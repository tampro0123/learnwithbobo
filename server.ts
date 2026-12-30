import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

// Persistent disk cache so every phrase spoken once replays in ~2ms forever
const CACHE_DIR = path.resolve(__dirname, '.tts_cache');
if (!fs.existsSync(CACHE_DIR)) {
  fs.mkdirSync(CACHE_DIR, { recursive: true });
}

const mp3MemoryCache = new Map<string, Buffer>();
const inFlightTts = new Map<string, Promise<Buffer>>();

function getCacheKey(text: string): string {
  return crypto
    .createHash('sha256')
    .update(`google-vi-v1:${text.trim()}`)
    .digest('hex')
    .slice(0, 24);
}

function readCachedMp3(text: string): Buffer | null {
  const key = getCacheKey(text);
  const mem = mp3MemoryCache.get(key);
  if (mem) return mem;

  const filePath = path.join(CACHE_DIR, `${key}.mp3`);
  if (fs.existsSync(filePath)) {
    try {
      const buf = fs.readFileSync(filePath);
      if (buf.length > 200) {
        mp3MemoryCache.set(key, buf);
        return buf;
      }
    } catch {
      // ignore unreadable cache file
    }
  }
  return null;
}

function writeCachedMp3(text: string, buf: Buffer): void {
  const key = getCacheKey(text);
  mp3MemoryCache.set(key, buf);
  try {
    fs.writeFileSync(path.join(CACHE_DIR, `${key}.mp3`), buf);
  } catch {
    // ignore disk write error
  }
}

// Split long sentences cleanly so Google TTS never truncates past ~180 chars
function splitTextIntoChunks(text: string, maxLen = 165): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return [clean];

  const chunks: string[] = [];
  const sentences = clean.split(/(?<=[.!?;:,])\s+/);
  let current = '';

  for (const part of sentences) {
    if (!part) continue;
    if ((current ? `${current} ${part}` : part).length <= maxLen) {
      current = current ? `${current} ${part}` : part;
      continue;
    }
    if (current) {
      chunks.push(current);
      current = '';
    }
    if (part.length <= maxLen) {
      current = part;
    } else {
      const words = part.split(' ');
      for (const w of words) {
        if ((current ? `${current} ${w}` : w).length <= maxLen) {
          current = current ? `${current} ${w}` : w;
        } else {
          if (current) chunks.push(current);
          current = w;
        }
      }
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function fetchGoogleViChunk(chunk: string): Promise<Buffer> {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=vi&client=tw-ob&q=${encodeURIComponent(
    chunk,
  )}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Referer: 'https://translate.google.com/',
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Google TTS returned HTTP ${response.status}`);
    }

    const arrayBuf = await response.arrayBuffer();
    const buf = Buffer.from(arrayBuf);
    if (buf.length < 200) {
      throw new Error('Dữ liệu âm thanh trả về trống.');
    }
    return buf;
  } finally {
    clearTimeout(timer);
  }
}

async function synthesizeGoogleViMp3(text: string): Promise<Buffer> {
  const normalized = text.trim();
  const cached = readCachedMp3(normalized);
  if (cached) return cached;

  const pending = inFlightTts.get(normalized);
  if (pending) return pending;

  const task = (async () => {
    try {
      const chunks = splitTextIntoChunks(normalized, 165);
      const buffers: Buffer[] = [];
      for (const chunk of chunks) {
        const chunkBuf = await fetchGoogleViChunk(chunk);
        buffers.push(chunkBuf);
      }
      const combined = Buffer.concat(buffers);
      writeCachedMp3(normalized, combined);
      return combined;
    } finally {
      inFlightTts.delete(normalized);
    }
  })();

  inFlightTts.set(normalized, task);
  return task;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const text = rawText.trim();

    if (!text) {
      res.status(400).json({ error: 'Thiếu nội dung cần đọc.' });
      return;
    }
    if (text.length > 500) {
      res.status(400).json({ error: 'Nội dung đọc quá dài.' });
      return;
    }

    const cached = readCachedMp3(text);
    if (cached) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Content-Length', String(cached.length));
      res.setHeader('Cache-Control', 'public, max-age=604800');
      res.setHeader('X-TTS-Cache', 'HIT');
      res.status(200).send(cached);
      return;
    }

    try {
      const mp3Buffer = await synthesizeGoogleViMp3(text);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Content-Length', String(mp3Buffer.length));
      res.setHeader('Cache-Control', 'public, max-age=604800');
      res.setHeader('X-TTS-Cache', 'MISS');
      res.status(200).send(mp3Buffer);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Lỗi khi tải giọng đọc tiếng Việt.';
      console.error('[Google TTS error]', message);
      res.status(502).json({
        code: 'TTS_ERROR',
        error: 'Chưa tải được giọng đọc tiếng Việt, ba mẹ vui lòng thử lại nhé.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

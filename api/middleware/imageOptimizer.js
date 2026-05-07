import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

export async function optimizeImage(file) {
  const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

  const timestamp = Date.now();
  const base = `img-${timestamp}-${Math.random().toString(36).slice(2,8)}`;

  const sizes = [
    { name: 'sm', width: 480 },
    { name: 'md', width: 768 },
    { name: 'lg', width: 1200 }
  ];

  const result = {};

  try {
    for (const s of sizes) {
      const out = path.join(uploadsDir, `${base}-${s.name}.webp`);
      await sharp(file.buffer)
        .resize(s.width)
        .webp({ quality: 80 })
        .toFile(out);
      result[s.name] = `/uploads/${base}-${s.name}.webp`;
    }

    // original converted to webp as well
    const origOut = path.join(uploadsDir, `${base}-orig.webp`);
    await sharp(file.buffer).webp({ quality: 85 }).toFile(origOut);
    result.original = `/uploads/${base}-orig.webp`;

    return result;
  } catch (err) {
    throw err;
  }
}

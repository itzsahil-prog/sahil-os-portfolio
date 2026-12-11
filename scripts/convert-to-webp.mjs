import sharp from 'sharp';
import { readdir, mkdir } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const publicDir = join(__dirname, '..', 'public');

async function convertToWebP() {
  try {
    const files = await readdir(publicDir);
    const imageFiles = files.filter(file => {
      const ext = extname(file).toLowerCase();
      return ['.png', '.jpg', '.jpeg'].includes(ext);
    });

    console.log(`Found ${imageFiles.length} images to convert`);

    for (const file of imageFiles) {
      const inputPath = join(publicDir, file);
      const outputPath = join(publicDir, basename(file, extname(file)) + '.webp');

      try {
        await sharp(inputPath)
          .webp({ quality: 80 })
          .toFile(outputPath);
        
        console.log(`✓ Converted ${file} → ${basename(outputPath)}`);
      } catch (err) {
        console.error(`✗ Failed to convert ${file}:`, err.message);
      }
    }

    console.log('\n✓ WebP conversion complete!');
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

convertToWebP();

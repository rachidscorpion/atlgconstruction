import { galleryOps } from './db';
import fs from 'fs';
import path from 'path';

export async function syncExistingImages() {
  const galleryDir = path.join(process.cwd(), 'public', 'gallery');
  
  if (!fs.existsSync(galleryDir)) {
    console.log('Gallery directory does not exist');
    return;
  }

  const files = fs.readdirSync(galleryDir);
  const imageFiles = files.filter((file) => /\.(jpg|jpeg|png|heic|heif)$/i.test(file));

  let added = 0;
  let skipped = 0;

  for (const file of imageFiles) {
    const existing = galleryOps.getByFilename(file);
    
    if (!existing) {
      const filePath = path.join(galleryDir, file);
      const stats = fs.statSync(filePath);
      const ext = path.extname(file).toLowerCase();
      const mimeTypes: Record<string, string> = {
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.heic': 'image/heic',
        '.heif': 'image/heif'
      };
      
      galleryOps.create(
        file,
        file,
        stats.size,
        mimeTypes[ext] || 'image/jpeg'
      );
      added++;
      console.log(`Added: ${file}`);
    } else {
      skipped++;
    }
  }

  console.log(`Sync complete: ${added} added, ${skipped} skipped`);
}

syncExistingImages().catch(console.error);

import { NextResponse } from 'next/server';
import { galleryOps } from '@/lib/db';
import { clearNextImageCache } from '@/lib/cache';
import { convertHeicToJpg, isHeicFile, generateJpgFilename, getImageMimeType } from '@/lib/image-converter';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const images = galleryOps.getAll();
    return NextResponse.json({ images });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gallery images' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file size (max 10MB)
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 10MB limit' },
        { status: 400 }
      );
    }

    // Get file extension
    const filename = file.name;
    const ext = path.extname(filename).toLowerCase();
    
    // Validate file type
    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.heic', '.heif'];
    if (!allowedExtensions.includes(ext)) {
      return NextResponse.json(
        { error: 'Invalid file type. Only JPG, PNG, and HEIC files are allowed' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    let fileBuffer: Buffer = Buffer.from(arrayBuffer);
    let finalFilename = filename;
    let originalFilename = filename;
    let mimeType = getImageMimeType(filename);

    // Convert HEIC to JPG if needed
    if (isHeicFile(filename)) {
      const result = await convertHeicToJpg(fileBuffer, 90);
      
      if (!result.success) {
        return NextResponse.json(
          { error: 'Failed to convert HEIC image: ' + result.error },
          { status: 500 }
        );
      }
      
      fileBuffer = result.buffer;
      finalFilename = generateJpgFilename(filename);
      mimeType = 'image/jpeg';
    }

    // Ensure unique filename
    const galleryDir = path.join(process.cwd(), 'public', 'gallery');
    let finalPath = path.join(galleryDir, finalFilename);
    let counter = 1;
    const nameWithoutExt = finalFilename.replace(/\.[^/.]+$/, '');
    const extFinal = path.extname(finalFilename);

    while (fs.existsSync(finalPath)) {
      finalFilename = `${nameWithoutExt}_${counter}${extFinal}`;
      finalPath = path.join(galleryDir, finalFilename);
      counter++;
    }

    // Save file
    fs.writeFileSync(finalPath, fileBuffer);

    // Save to database
    const imageRecord = galleryOps.create(
      finalFilename,
      originalFilename,
      fileBuffer.length,
      mimeType
    );

    // Clear cache to force rebuild
    await clearNextImageCache();

    return NextResponse.json({
      success: true,
      image: imageRecord,
      message: 'Image uploaded successfully'
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    );
  }
}

import heicConvert from 'heic-convert';

export interface ConversionResult {
  buffer: Buffer;
  format: string;
  success: boolean;
  error?: string;
}

export async function convertHeicToJpg(
  heicBuffer: Buffer,
  quality: number = 90
): Promise<ConversionResult> {
  try {
    const outputBuffer = await heicConvert({
      buffer: heicBuffer,
      format: 'JPEG',
      quality: quality
    });

    return {
      buffer: outputBuffer,
      format: 'jpg',
      success: true
    };
  } catch (error) {
    console.error('HEIC conversion error:', error);
    return {
      buffer: Buffer.alloc(0),
      format: '',
      success: false,
      error: error instanceof Error ? error.message : 'Unknown conversion error'
    };
  }
}

export function isHeicFile(filename: string): boolean {
  const ext = filename.toLowerCase();
  return ext.endsWith('.heic') || ext.endsWith('.heif');
}

export function generateJpgFilename(originalFilename: string): string {
  const nameWithoutExt = originalFilename.replace(/\.[^/.]+$/, '');
  return `${nameWithoutExt}.jpg`;
}

export function getImageMimeType(filename: string): string {
  const ext = filename.toLowerCase();
  const mimeTypes: Record<string, string> = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.heic': 'image/heic',
    '.heif': 'image/heif',
    '.webp': 'image/webp',
    '.gif': 'image/gif'
  };
  
  for (const [extension, mimeType] of Object.entries(mimeTypes)) {
    if (ext.endsWith(extension)) {
      return mimeType;
    }
  }
  
  return 'application/octet-stream';
}

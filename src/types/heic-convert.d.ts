declare module 'heic-convert' {
  export interface ConvertOptions {
    buffer: Buffer;
    format: 'JPEG' | 'PNG' | 'HEIF';
    quality?: number;
  }

  export default function convert(options: ConvertOptions): Promise<Buffer>;
}

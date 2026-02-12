import fs from 'fs';
import path from 'path';

export async function clearNextImageCache(): Promise<boolean> {
  try {
    const cacheDir = path.join(process.cwd(), '.next', 'cache', 'images');
    
    if (fs.existsSync(cacheDir)) {
      // Delete the entire images cache directory
      fs.rmSync(cacheDir, { recursive: true, force: true });
      console.log('Cleared Next.js image cache');
    }

    // Also try to clear any Next server-side cache
    const serverCacheDir = path.join(process.cwd(), '.next', 'server');
    if (fs.existsSync(serverCacheDir)) {
      const pagesCachePath = path.join(serverCacheDir, 'pages');
      if (fs.existsSync(pagesCachePath)) {
        fs.rmSync(pagesCachePath, { recursive: true, force: true });
      }
      const appCachePath = path.join(serverCacheDir, 'app');
      if (fs.existsSync(appCachePath)) {
        fs.rmSync(appCachePath, { recursive: true, force: true });
      }
    }

    return true;
  } catch (error) {
    console.error('Error clearing cache:', error);
    return false;
  }
}

export async function rebuildCache(): Promise<void> {
  // Trigger a cache rebuild by touching the page file
  // This will cause Next.js to regenerate the page on next request
  try {
    const pagePath = path.join(process.cwd(), 'src', 'app', 'page.tsx');
    if (fs.existsSync(pagePath)) {
      const stats = fs.statSync(pagePath);
      const newTime = new Date(stats.mtime.getTime() + 1000);
      fs.utimesSync(pagePath, newTime, newTime);
    }
  } catch (error) {
    console.error('Error triggering cache rebuild:', error);
  }
}

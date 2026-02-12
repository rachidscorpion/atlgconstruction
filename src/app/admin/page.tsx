"use client";

import { useState, useEffect } from 'react';
import GalleryManager from '@/components/admin/GalleryManager';

interface GalleryImage {
  id: number;
  filename: string;
  original_filename: string;
  uploaded_at: string;
  file_size: number | null;
  mime_type: string | null;
}

export default function AdminDashboard() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchImages = async () => {
    try {
      const response = await fetch('/api/admin/gallery');
      const data = await response.json();
      setImages(data.images || []);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleUpload = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/admin/gallery', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setRefreshing(true);
        fetchImages();
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch (error) {
      alert('Upload failed');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this image?')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/gallery/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (response.ok) {
        setRefreshing(true);
        fetchImages();
      } else {
        alert(data.error || 'Delete failed');
      }
    } catch (error) {
      alert('Delete failed');
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '1.5rem', color: '#666' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.75rem', color: '#333' }}>
          Gallery Management
        </h2>
        <p style={{ margin: '0.5rem 0 0 0', color: '#666' }}>
          Total images: {images.length}
        </p>
      </div>

      <GalleryManager
        images={images}
        onUpload={handleUpload}
        onDelete={handleDelete}
        refreshing={refreshing}
      />
    </div>
  );
}

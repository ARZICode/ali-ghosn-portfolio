import { useRef, useState } from 'react';
import './ImageUploader.css';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export default function ImageUploader({
  label = 'Upload Image',
  endpoint = '/uploads/image',
  fieldName = 'image',
  accept = 'image/jpeg,image/png,image/webp',
  folder = 'uploads',
  token = '',
  currentUrl = '',
  isImage = true,
  onUploaded,
}) {
  const inputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadedUrl, setUploadedUrl] = useState('');

  const activeUrl = uploadedUrl || currentUrl;

  const handleFilePick = (e) => {
    const file = e.target.files?.[0] || null;
    setError('');
    setSelectedFile(file);
  };

  const handleUpload = async () => {
    setError('');

    if (!selectedFile) {
      setError('Please choose a file first.');
      return;
    }

    if (!token) {
      setError('Admin authentication token is missing.');
      return;
    }

    const formData = new FormData();
    formData.append(fieldName, selectedFile);
    if (folder) {
      formData.append('folder', folder);
    }

    setUploading(true);
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      let payload = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      if (!response.ok) {
        throw new Error(
          (payload && payload.message) || `Upload failed (${response.status})`
        );
      }

      const resolvedUrl =
        payload?.data?.url ||
        payload?.data?.avatar_url ||
        payload?.data?.cv_url ||
        '';

      setUploadedUrl(resolvedUrl);
      setSelectedFile(null);
      if (inputRef.current) {
        inputRef.current.value = '';
      }

      if (onUploaded) {
        onUploaded(resolvedUrl, payload?.data);
      }
    } catch (err) {
      setError(err.message || 'Upload error');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="uploader-box">
      <div className="uploader-header">
        <span className="uploader-label">{label}</span>
        {activeUrl && (
          <a
            href={activeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="uploader-link"
          >
            Open Current File
          </a>
        )}
      </div>

      {isImage && activeUrl && (
        <div className="uploader-preview-wrap">
          <img src={activeUrl} alt={label} className="uploader-preview-img" />
        </div>
      )}

      <div className="uploader-controls">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFilePick}
          className="uploader-file-input"
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleUpload}
          disabled={uploading || !selectedFile}
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>
      </div>

      {selectedFile && (
        <p className="uploader-meta">
          Selected: {selectedFile.name} ({Math.max(1, Math.round(selectedFile.size / 1024))} KB)
        </p>
      )}

      {error && <div className="uploader-error">{error}</div>}
    </div>
  );
}
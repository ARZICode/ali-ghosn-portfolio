const path = require('path');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { supabase, isSupabaseConfigured, imageBucket, docBucket } = require('../config/supabase');

const uploadToBucket = async ({ file, bucket, folder }) => {
  if (!file || !file.buffer) {
    throw new ApiError(400, 'No file uploaded');
  }

  if (!isSupabaseConfigured() || !supabase) {
    throw new ApiError(500, 'Supabase Storage is not configured');
  }

  const ext = path.extname(file.originalname || '').toLowerCase() || '';
  const baseName = path
    .basename(file.originalname || 'file', ext)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);

  const objectPath = `${folder}/${Date.now()}-${Math.round(Math.random() * 1e6)}-${baseName || 'file'}${ext}`;

  const { error: uploadError } = await supabase.storage
    .from(bucket)
    .upload(objectPath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (uploadError) {
    throw new ApiError(500, `Storage upload failed: ${uploadError.message}`);
  }

  const { data: publicData } = supabase.storage.from(bucket).getPublicUrl(objectPath);

  if (!publicData || !publicData.publicUrl) {
    throw new ApiError(500, 'Failed to generate public file URL');
  }

  return {
    url: publicData.publicUrl,
    path: objectPath,
    bucket,
    mime_type: file.mimetype,
    size: file.size,
  };
};

const uploadImage = asyncHandler(async (req, res) => {
  const folder = (req.body && req.body.folder) || 'uploads';
  const uploaded = await uploadToBucket({
    file: req.file,
    bucket: imageBucket,
    folder,
  });

  res.status(200).json({
    success: true,
    message: 'Image uploaded successfully',
    data: uploaded,
  });
});

const uploadDocument = asyncHandler(async (req, res) => {
  const folder = (req.body && req.body.folder) || 'documents';
  const uploaded = await uploadToBucket({
    file: req.file,
    bucket: docBucket,
    folder,
  });

  res.status(200).json({
    success: true,
    message: 'Document uploaded successfully',
    data: uploaded,
  });
});

module.exports = {
  uploadImage,
  uploadDocument,
};
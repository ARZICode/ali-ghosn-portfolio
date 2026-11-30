const path = require('path');
const supabaseModule = require('../config/supabase');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { getProfile, updateProfile } = require('../models/profileModel');

const supabaseClient =
  supabaseModule.supabase || supabaseModule.default || supabaseModule;
const imageBucket = supabaseModule.imageBucket;
const docBucket = supabaseModule.docBucket;

const EXTENSION_BY_MIME = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
};

const uploadBufferToBucket = async ({ bucket, folder, file }) => {
  if (!file || !file.buffer) {
    throw ApiError.badRequest('No file uploaded');
  }

  if (!supabaseClient || typeof supabaseClient.storage?.from !== 'function') {
    throw new ApiError(
      500,
      'Supabase storage is not configured. Check SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY on the server.'
    );
  }

  if (!bucket) {
    throw new ApiError(500, 'Supabase storage bucket is not configured');
  }

  const ext =
    EXTENSION_BY_MIME[file.mimetype] ||
    path.extname(file.originalname || '').toLowerCase() ||
    '';
  const safeName = `${folder}/${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;

  const { error: uploadError } = await supabaseClient.storage
    .from(bucket)
    .upload(safeName, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  if (uploadError) {
    throw new ApiError(500, `Storage upload failed: ${uploadError.message}`);
  }

  const { data: publicData } = supabaseClient.storage
    .from(bucket)
    .getPublicUrl(safeName);

  if (!publicData || !publicData.publicUrl) {
    throw new ApiError(500, 'Failed to resolve public URL for uploaded file');
  }

  return {
    url: publicData.publicUrl,
    path: safeName,
  };
};

const getPublicProfile = asyncHandler(async (req, res) => {
  const profile = await getProfile();
  res.status(200).json({
    success: true,
    data: {
      profile,
    },
  });
});

const editProfile = asyncHandler(async (req, res) => {
  const payload = req.body || {};

  if (payload.email && typeof payload.email === 'string') {
    const trimmedEmail = payload.email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      throw ApiError.badRequest('Please provide a valid email address');
    }
    payload.email = trimmedEmail;
  }

  const updated = await updateProfile(payload);
  if (!updated) {
    throw ApiError.badRequest('No valid profile fields provided for update');
  }

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: {
      profile: updated,
    },
  });
});

const uploadAvatar = asyncHandler(async (req, res) => {
  const uploaded = await uploadBufferToBucket({
    bucket: imageBucket,
    folder: 'avatars',
    file: req.file,
  });

  const updated = await updateProfile({
    profile_image_url: uploaded.url,
    profile_image_path: uploaded.path,
  });

  res.status(200).json({
    success: true,
    message: 'Profile image uploaded successfully',
    data: {
      url: uploaded.url,
      path: uploaded.path,
      profile_image_url: uploaded.url,
      avatar_url: uploaded.url,
      profile: updated,
    },
  });
});

const uploadCv = asyncHandler(async (req, res) => {
  const uploaded = await uploadBufferToBucket({
    bucket: docBucket,
    folder: 'cv',
    file: req.file,
  });

  const updated = await updateProfile({
    cv_url: uploaded.url,
    cv_path: uploaded.path,
  });

  res.status(200).json({
    success: true,
    message: 'CV uploaded successfully',
    data: {
      url: uploaded.url,
      path: uploaded.path,
      cv_url: uploaded.url,
      profile: updated,
    },
  });
});

module.exports = {
  getPublicProfile,
  editProfile,
  uploadAvatar,
  uploadCv,
};
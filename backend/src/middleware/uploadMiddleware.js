const multer = require('multer');
const ApiError = require('../utils/ApiError');

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_CV_BYTES = 10 * 1024 * 1024;

const ALLOWED_IMAGE_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const ALLOWED_CV_MIMES = new Set(['application/pdf']);

const storage = multer.memoryStorage();

const createUploader = ({ allowedMimes, maxBytes, label }) => {
  const rawUpload = multer({
    storage,
    limits: {
      fileSize: maxBytes,
      files: 1,
    },
    fileFilter: (req, file, cb) => {
      if (!allowedMimes.has(file.mimetype)) {
        return cb(
          ApiError.badRequest(
            `Invalid ${label} file type (${file.mimetype}). Allowed types: ${Array.from(allowedMimes).join(', ')}`
          )
        );
      }
      return cb(null, true);
    },
  });

  return (fieldName) => (req, res, next) => {
    rawUpload.single(fieldName)(req, res, (err) => {
      if (!err) {
        return next();
      }

      if (err instanceof multer.MulterError) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          const maxMb = Math.round(maxBytes / (1024 * 1024));
          return next(ApiError.badRequest(`${label} exceeds maximum size of ${maxMb} MB`));
        }
        return next(ApiError.badRequest(`Upload error: ${err.message}`));
      }

      return next(err);
    });
  };
};

const uploadProfileImage = createUploader({
  allowedMimes: ALLOWED_IMAGE_MIMES,
  maxBytes: MAX_IMAGE_BYTES,
  label: 'Profile image',
});

const uploadCvDocument = createUploader({
  allowedMimes: ALLOWED_CV_MIMES,
  maxBytes: MAX_CV_BYTES,
  label: 'CV document',
});

module.exports = {
  uploadProfileImage,
  uploadCvDocument,
};
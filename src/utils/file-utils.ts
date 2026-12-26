import { extname } from 'path';
import { randomBytes } from 'crypto';
import { BadRequestException } from '@nestjs/common';

// Self-hosting hardening: only images, max 5 MB.
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;

const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'];
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/heic',
];

export const editFileName = (req, file, callback) => {
  const fileExtName = extname(file.originalname).toLowerCase();
  const randomName = randomBytes(8).toString('hex');
  callback(null, `${randomName}${fileExtName}`);
};

export const imageFileFilter = (req, file, callback) => {
  const fileExtName = extname(file.originalname).toLowerCase();
  if (
    !ALLOWED_EXTENSIONS.includes(fileExtName) ||
    !ALLOWED_MIME_TYPES.includes(file.mimetype)
  ) {
    return callback(
      new BadRequestException('Only image files are allowed'),
      false,
    );
  }
  callback(null, true);
};

// Public base URL of this deployment. Render sets RENDER_EXTERNAL_URL itself.
export const getPublicUrl = () =>
  (
    process.env.PUBLIC_URL ||
    process.env.RENDER_EXTERNAL_URL ||
    `http://localhost:${process.env.PORT || 3001}`
  ).replace(/\/+$/, '');

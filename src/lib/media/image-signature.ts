// Verifica la firma binaria (magic bytes) de una imagen para no confiar solo en el MIME que declara el cliente.
// Sin dependencias. Usado por: api/admin/upload/route.ts.

export const UPLOAD_IMAGE_TYPES = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
} as const;

export type UploadImageType = keyof typeof UPLOAD_IMAGE_TYPES;

export function isUploadImageType(type: string): type is UploadImageType {
  return Object.hasOwn(UPLOAD_IMAGE_TYPES, type);
}

export function matchesImageSignature(bytes: Uint8Array, type: UploadImageType): boolean {
  const ascii = (start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));
  switch (type) {
    case "image/jpeg": return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    case "image/png": return bytes[0] === 0x89 && ascii(1, 4) === "PNG";
    case "image/gif": return ascii(0, 4) === "GIF8";
    case "image/webp": return ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP";
  }
}

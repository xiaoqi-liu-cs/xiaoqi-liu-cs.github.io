import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// next/image and plain tags don't add basePath to files in public/, so do it here.
export function withBasePath(src: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
  const isLocalPath = src?.startsWith('/') && !src.startsWith('//');

  if (!basePath || !isLocalPath || src.startsWith(`${basePath}/`)) {
    return src;
  }

  return `${basePath}${src}`;
}

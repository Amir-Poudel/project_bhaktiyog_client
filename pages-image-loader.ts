"use client";

import type { ImageLoaderProps } from "next/image";

const responsivePhotos = new Set([
  "/images/about-spiritual.webp",
  "/images/bhaktiyog_guru.webp",
  "/images/future-gurukul.webp",
  "/images/गौसेवा तथा गौसंरक्षण.webp",
  "/images/वैदिक गुरुकुल स्थापना.webp",
]);

export default function pagesImageLoader({ src, width }: ImageLoaderProps) {
  if (!src.startsWith("/") || src.startsWith("//")) return src;
  const path = responsivePhotos.has(src) && width <= 800
    ? src.replace(/\.webp$/, width <= 480 ? "-480.webp" : "-800.webp")
    : src;
  return (process.env.NEXT_PUBLIC_BASE_PATH || "") + path;
}

export type GalleryCategory = "गौसेवा" | "गुरुकुल" | "योग र साधना" | "सेवा";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

// Add only approved photographs with factual captions and dimensions.
export const galleryItems: GalleryItem[] = [];

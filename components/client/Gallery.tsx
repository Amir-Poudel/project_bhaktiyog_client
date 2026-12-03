"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import { galleryItems, type GalleryCategory } from "@/data/gallery";

const filters: ("सबै" | GalleryCategory)[] = ["सबै", "गौसेवा", "गुरुकुल", "योग र साधना", "सेवा"];

export default function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("सबै");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = filter === "सबै" ? galleryItems : galleryItems.filter((item) => item.category === filter);
  const current = selected === null ? null : visible[selected];

  function move(direction: number) {
    setSelected((index) => index === null || visible.length === 0 ? null : (index + direction + visible.length) % visible.length);
  }

  return <>
    <div className="gallery-filters" aria-label="तस्बिरको वर्ग छान्नुहोस्">
      {filters.map((item) => <button key={item} type="button" className="gallery-filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}
    </div>
    <p className="gallery-count" aria-live="polite">{visible.length === 0 ? "यस वर्गमा हाल तस्बिर उपलब्ध छैनन्।" : `${visible.length} तस्बिर`}</p>
    {visible.length === 0 ? <div className="empty-gallery"><Images size={36} strokeWidth={1.5} aria-hidden="true" /><h2>तस्बिरहरू उपलब्ध छैनन्</h2><p>स्वीकृत तस्बिरहरू उपलब्ध भएपछि यहाँ प्रस्तुत गरिनेछ।</p><Link href="/contact-us" className="text-link">थप जानकारीका लागि सम्पर्क गर्नुहोस्</Link></div> : <div className="gallery-grid">{visible.map((item, index) => <figure key={item.src}><button type="button" className="gallery-image-button" aria-label={`${item.caption} ठूलो तस्बिर हेर्नुहोस्`} onClick={() => { setSelected(index); dialog.current?.showModal(); }}><Image src={item.src} alt={item.alt} width={item.width} height={item.height} /></button><figcaption>{item.caption}</figcaption></figure>)}</div>}
    <dialog ref={dialog} className="gallery-dialog" aria-label="तस्बिर हेर्नुहोस्" onClose={() => setSelected(null)} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }}>
      {current && <div className="gallery-dialog-content"><button type="button" className="gallery-dialog-close" onClick={() => dialog.current?.close()}>बन्द गर्नुहोस्</button><Image src={current.src} alt={current.alt} width={current.width} height={current.height} /><p>{current.caption} · {(selected ?? 0) + 1} / {visible.length}</p>{visible.length > 1 && <div className="gallery-dialog-actions"><button type="button" onClick={() => move(-1)}>अघिल्लो</button><button type="button" onClick={() => move(1)}>अर्को</button></div>}</div>}
    </dialog>
  </>;
}

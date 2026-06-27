"use client";

import Image from "next/image";
import { useState } from "react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  return (
    <div className="product-gallery">
      <div className="product-gallery__main"><Image src={images[active]} alt={`${name} 图片 ${active + 1}`} fill priority sizes="(max-width: 900px) 100vw, 58vw" /></div>
      <div className="product-gallery__thumbs">{images.map((image, index) => <button key={image} className={active === index ? "is-active" : ""} onClick={() => setActive(index)} aria-label={`查看第 ${index + 1} 张图片`}><Image src={image} alt="" fill sizes="96px" /></button>)}</div>
    </div>
  );
}

'use client';

import { useOSStore } from '@/store/useOSStore';
import Image, { type StaticImageData } from 'next/image';
import BgImg from '../../../public/BgImgRajath.png';

export default function Preview() {
  const { windows } = useOSStore();
  const previewWindow = windows['Preview'];
  const url = previewWindow?.url;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  // Fallback map if url is not a direct path
  const imageMap: Record<string, StaticImageData> = {
    'portrait.jpg': BgImg,
    'STAGE VISUALS': BgImg, // Fallback for now since no other images exist
    'COLLAGE': BgImg
  };

  const resolvedUrl = url && url.startsWith('/') ? `${basePath}${url}` : url;
  const imgSrc = url && imageMap[url] ? imageMap[url] : (resolvedUrl || BgImg);

  return (
    <div className="flex flex-col h-full w-full bg-[#1e1e1e] overflow-hidden">
      <div className="h-10 border-b border-[#3c3c3c] flex items-center justify-center bg-[#2d2d2d]">
        <div className="text-xs font-medium text-gray-300">{url || 'Preview'}</div>
      </div>
      <div className="flex-1 overflow-auto relative flex items-center justify-center p-4">
        <div className="relative w-full h-full">
          <Image 
            src={imgSrc} 
            alt={url || "Preview Image"} 
            fill 
            className="object-contain drop-shadow-xl" 
          />
        </div>
      </div>
    </div>
  );
}

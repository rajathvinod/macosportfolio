'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ZoomIn, ZoomOut, RotateCw, RotateCcw } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import BgImg from '../../../public/BgImgRajath.png';
import RajathPixel from '../../../public/RajathPixel.png';

export default function Preview() {
  const { windows } = useOSStore();
  const previewWindow = windows['Preview'];
  const url = previewWindow?.url;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const imageMap: Record<string, StaticImageData> = {
    'portrait.jpg': RajathPixel,
    'STAGE VISUALS': BgImg,
    'COLLAGE': BgImg,
  };

  const resolvedUrl = url && url.startsWith('/') ? `${basePath}${url}` : url;
  const imgSrc = url && imageMap[url] ? imageMap[url] : resolvedUrl || RajathPixel;
  const isPixelPortrait = imgSrc === RajathPixel;

  return (
    <div className="flex flex-col h-full w-full bg-[#1e1e1e] overflow-hidden">
      <div className="h-10 border-b border-[#3c3c3c] flex items-center justify-between px-4 bg-[#2d2d2d] shrink-0">
        <div className="text-xs font-medium text-gray-300 truncate">{url || 'Preview'}</div>

        <div className="flex items-center space-x-2 text-gray-300">
          <button
            onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
            className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut size={15} />
          </button>
          <span className="text-[11px] font-mono w-10 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
            className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn size={15} />
          </button>
          <button
            onClick={() => setRotation((r) => (r - 90) % 360)}
            className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            title="Rotate Left"
          >
            <RotateCcw size={15} />
          </button>
          <button
            onClick={() => setRotation((r) => (r + 90) % 360)}
            className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            title="Rotate Right"
          >
            <RotateCw size={15} />
          </button>
          {(zoom !== 1 || rotation !== 0) && (
            <button
              onClick={() => {
                setZoom(1);
                setRotation(0);
              }}
              className="text-[11px] px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-auto relative flex items-center justify-center p-6">
        <div
          className="relative w-full h-full transition-transform duration-200"
          style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}
        >
          <Image
            src={imgSrc}
            alt={url || 'Preview Image'}
            fill
            className="object-contain drop-shadow-xl"
            style={isPixelPortrait ? { imageRendering: 'pixelated' } : undefined}
          />
        </div>
      </div>
    </div>
  );
}

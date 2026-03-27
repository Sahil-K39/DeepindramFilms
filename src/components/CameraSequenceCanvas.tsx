"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 240;

const currentFrame = (index: number) =>
  `/camera/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

export default function CameraSequenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { scrollYProgress } = useScroll();
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const hasInitialized = useRef(false);
  const [loadedCount, setLoadedCount] = useState(0);

  // Preload images
  useEffect(() => {
    if (hasInitialized.current) return;
    hasInitialized.current = true;
    
    let loaded = 0;
    for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        img.src = currentFrame(i);
        img.onload = () => {
          loaded++;
          setLoadedCount(loaded);
        };
        img.onerror = () => {
          // Retry logic or just count as loaded to unblock
          loaded++;
          setLoadedCount(loaded);
        }
        imagesRef.current.push(img);
    }
  }, []);

  const render = useCallback((index: number) => {
    if (!canvasRef.current) return;
    const context = canvasRef.current.getContext("2d", { alpha: false });
    if (!context) return;
    
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    
    // Clear background
    context.fillStyle = "#050505";
    context.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    const img = imagesRef.current[index - 1];
    
    if (img && img.complete && img.naturalWidth > 0) {
      // Calculate scaling to cover or contain
      const scale = Math.min(
          canvasRef.current.width / img.naturalWidth,
          canvasRef.current.height / img.naturalHeight
      );
      
      const width = img.naturalWidth * scale;
      const height = img.naturalHeight * scale;
      const x = (canvasRef.current.width - width) / 2;
      const y = (canvasRef.current.height - height) / 2;
      
      context.drawImage(img, x, y, width, height);
    }
  }, []);

  useEffect(() => {
    render(Math.min(Math.round(frameIndex.get()), FRAME_COUNT));
    
    const unsubscribe = frameIndex.on("change", (latest) => {
      const current = Math.min(Math.round(latest), FRAME_COUNT);
      requestAnimationFrame(() => render(current));
    });
    
    return () => unsubscribe();
  }, [render, frameIndex, loadedCount]);

  useEffect(() => {
    const resizeCanvas = () => {
      if (canvasRef.current) {
        const dpr = window.devicePixelRatio || 1;
        canvasRef.current.width = window.innerWidth * dpr;
        canvasRef.current.height = window.innerHeight * dpr;
        render(Math.min(Math.round(frameIndex.get()), FRAME_COUNT));
      }
    };
    
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [render, frameIndex]);

  return (
    <div className="fixed inset-0 z-0 h-screen w-full pointer-events-none bg-[#050505]">
      {/* Removed contrast/brightness filters to prevent amplifying source photography grain */}
      <canvas 
        ref={canvasRef} 
        className="w-full h-full block" 
        style={{ 
          transform: "translateZ(0)" /* Force HW acceleration */ 
        }} 
      />
      {/* Temporary visual debug flag, will naturally fade as frames load */}
      {loadedCount < FRAME_COUNT && (
         <div className="absolute top-8 left-8 text-[#E60000] z-50 text-xs font-mono">
            Loading Cinematic Frames: {loadedCount}/{FRAME_COUNT}
         </div>
      )}
    </div>
  );
}

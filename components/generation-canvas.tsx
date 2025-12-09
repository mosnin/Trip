"use client";

import { useEffect, useRef } from "react";
import { Progress } from "@/components/ui/progress";

interface GenerationCanvasProps {
  imageData?: string;
  step?: number;
  totalSteps?: number;
  message?: string;
  isGenerating: boolean;
}

export function GenerationCanvas({
  imageData,
  step = 0,
  totalSteps = 50,
  message,
  isGenerating,
}: GenerationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (imageData && canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx) return;

      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, 512, 512);
        ctx.drawImage(img, 0, 0, 512, 512);
      };
      img.src = imageData;
    }
  }, [imageData]);

  const progress = totalSteps > 0 ? (step / totalSteps) * 100 : 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-gray-700 bg-gray-900">
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          width={512}
          height={512}
          className="w-full h-full object-contain"
        />

        {/* Loading overlay */}
        {isGenerating && !imageData && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/90">
            <div className="text-center">
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-cyan-500/10 border border-cyan-500/50 rounded-lg">
                <div className="w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                <span className="text-cyan-400 font-mono text-sm">
                  Initializing...
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Scanning line effect during generation */}
        {isGenerating && imageData && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"
                 style={{ top: `${progress}%` }} />
          </div>
        )}

        {/* Corners decoration */}
        <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-cyan-500/50" />
        <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-cyan-500/50" />
        <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-cyan-500/50" />
        <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-cyan-500/50" />
      </div>

      {/* Progress bar and info */}
      {isGenerating && (
        <div className="mt-4 space-y-3">
          <Progress value={progress} className="h-2" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">
              {message || 'Processing...'}
            </span>
            <span className="font-mono text-cyan-400">
              {step}/{totalSteps}
            </span>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/50 rounded-full">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              <span className="text-purple-400 text-xs font-mono">
                Running {totalSteps} inference steps on your GPU via WebGPU
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

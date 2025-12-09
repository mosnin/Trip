"use client";

import { useState } from "react";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GenerateButtonProps {
  onClick: () => void;
  disabled?: boolean;
  isGenerating?: boolean;
}

export function GenerateButton({ onClick, disabled, isGenerating }: GenerateButtonProps) {
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const ripple = { id: Date.now(), x, y };
    setRipples((prev) => [...prev, ripple]);

    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
    }, 600);

    onClick();
  };

  return (
    <div className="relative inline-block">
      <Button
        onClick={handleClick}
        disabled={disabled || isGenerating}
        variant="cyberpunk"
        size="lg"
        className="relative overflow-hidden group min-w-[200px] text-lg font-bold"
      >
        {/* Ripple effects */}
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="absolute bg-white/30 rounded-full animate-ripple"
            style={{
              left: ripple.x,
              top: ripple.y,
              width: 20,
              height: 20,
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}

        {/* Button content */}
        <span className="relative flex items-center gap-2">
          <Zap className={`w-5 h-5 ${isGenerating ? 'animate-pulse' : ''}`} />
          {isGenerating ? 'Generating...' : 'Generate'}
        </span>

        {/* Shine effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </Button>

      {/* Glow effect */}
      {isGenerating && (
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500 to-purple-500 blur-xl opacity-75 animate-pulse" />
      )}
    </div>
  );
}

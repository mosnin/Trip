"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getRandomPreset } from "@/lib/presets";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function PromptInput({ value, onChange, disabled }: PromptInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleRandomPrompt = () => {
    onChange(getRandomPreset());
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="relative">
        {/* Glowing border effect */}
        <div
          className={`absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-lg blur opacity-0 transition-opacity duration-500 ${
            isFocused ? "opacity-75 animate-glow" : ""
          }`}
        />

        {/* Input container */}
        <div className="relative bg-gray-900 border-2 border-gray-700 rounded-lg p-1">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            disabled={disabled}
            placeholder="Describe your vision... (e.g., 'cyberpunk samurai in neon city')"
            className="w-full min-h-[120px] px-4 py-3 bg-transparent text-gray-100 placeholder-gray-500 resize-none focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          />

          {/* Random button */}
          <div className="flex justify-end px-2 pb-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRandomPrompt}
              disabled={disabled}
              className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Surprise Me
            </Button>
          </div>
        </div>
      </div>

      {/* Character count */}
      <div className="mt-2 text-right">
        <span className="text-xs text-gray-500">
          {value.length} characters
        </span>
      </div>
    </div>
  );
}

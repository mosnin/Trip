"use client";

export function Hero() {
  return (
    <div className="relative overflow-hidden py-12 md:py-20">
      {/* Animated background grid */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-20 left-1/4 w-72 h-72 bg-cyan-500/30 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="container mx-auto px-4 text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-cyan-500/10 border border-cyan-500/50 rounded-full">
          <span className="text-cyan-400 text-sm font-mono">
            ✨ Powered by WebGPU & ONNX Runtime
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-glitch">
          Stable Diffusion in Your Browser
        </h1>

        <p className="text-xl md:text-2xl text-cyan-400 mb-4 font-bold">
          No Server Required
        </p>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8 text-sm md:text-base">
          Experience the power of AI image generation running 100% in your browser.
          No backend, no APIs, no keys. Just pure WebGPU acceleration.
        </p>

        <div className="flex flex-wrap gap-4 justify-center text-xs md:text-sm text-gray-500">
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Client-Side Only</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
            <span>WebGPU Accelerated</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-full border border-gray-700">
            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
            <span>IndexedDB Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
}

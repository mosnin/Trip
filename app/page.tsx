"use client";

import { useState, useEffect } from "react";
import { Hero } from "@/components/hero";
import { PromptInput } from "@/components/prompt-input";
import { GenerateButton } from "@/components/generate-button";
import { GenerationCanvas } from "@/components/generation-canvas";
import { ImageGallery } from "@/components/image-gallery";
import { stableDiffusion } from "@/services/stable-diffusion";
import { imageDB } from "@/services/indexdb";
import { useToast } from "@/components/ui/use-toast";
import { Github, Info } from "lucide-react";

interface GeneratedImage {
  id: string;
  prompt: string;
  imageData: string;
  timestamp: number;
}

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentImage, setCurrentImage] = useState<string>();
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps, setTotalSteps] = useState(50);
  const [statusMessage, setStatusMessage] = useState("");
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);
  const { toast } = useToast();

  // Load gallery on mount
  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const images = await imageDB.getRecentImages(9);
      setGallery(images);
    } catch (error) {
      console.error("Failed to load gallery:", error);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Empty prompt",
        description: "Please enter a prompt to generate an image.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    setCurrentImage(undefined);
    setCurrentStep(0);

    // Show first-time loading message
    if (!isInitialized) {
      toast({
        title: "⚡ First Load",
        description: "Models are downloading (~60s). Future generations will be instant!",
      });
      setIsInitialized(true);
    }

    try {
      const imageData = await stableDiffusion.generate(
        {
          prompt,
          numInferenceSteps: 50,
          guidanceScale: 7.5,
          width: 512,
          height: 512,
        },
        (progress) => {
          if (progress.status === "loading") {
            setStatusMessage(progress.message || "Loading models...");
          } else if (progress.status === "generating") {
            setCurrentStep(progress.step || 0);
            setTotalSteps(progress.totalSteps || 50);
            setStatusMessage(progress.message || "Generating...");

            if (progress.imageData) {
              setCurrentImage(progress.imageData);
            }
          } else if (progress.status === "complete") {
            setStatusMessage("Complete!");
            if (progress.imageData) {
              setCurrentImage(progress.imageData);
            }
          } else if (progress.status === "error") {
            console.error("Generation error:", progress.message);
          }
        }
      );

      // Save to gallery
      await imageDB.saveImage(prompt, imageData);
      await loadGallery();

      toast({
        title: "✨ Generation Complete!",
        description: "Your masterpiece has been created and saved.",
      });
    } catch (error) {
      console.error("Generation failed:", error);
      toast({
        title: "Generation Failed",
        description: `Error: ${error}`,
        variant: "destructive",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    try {
      await imageDB.deleteImage(id);
      await loadGallery();
      toast({
        title: "Image Deleted",
        description: "The image has been removed from your gallery.",
      });
    } catch (error) {
      console.error("Delete failed:", error);
      toast({
        title: "Delete Failed",
        description: `Error: ${error}`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-lg flex items-center justify-center font-bold text-xl">
              🎨
            </div>
            <div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
                PyDream
              </h1>
              <p className="text-xs text-gray-500">Stable Diffusion • WebGPU</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <Hero />

      {/* Main content */}
      <main className="container mx-auto px-4 py-12 space-y-12">
        {/* Info banner */}
        <div className="max-w-4xl mx-auto">
          <div className="flex items-start gap-3 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-300">
              <p className="font-semibold text-cyan-400 mb-1">
                Browser-Native AI Image Generation
              </p>
              <p className="text-gray-400">
                This demo uses Transformers.js and ONNX Runtime with WebGPU acceleration.
                All processing happens in your browser - no data is sent to any server.
                First load downloads models (~60 seconds), then generation is instant!
              </p>
            </div>
          </div>
        </div>

        {/* Prompt input */}
        <div className="space-y-6">
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            disabled={isGenerating}
          />

          <div className="text-center">
            <GenerateButton
              onClick={handleGenerate}
              disabled={!prompt.trim()}
              isGenerating={isGenerating}
            />
          </div>
        </div>

        {/* Generation canvas */}
        {(isGenerating || currentImage) && (
          <GenerationCanvas
            imageData={currentImage}
            step={currentStep}
            totalSteps={totalSteps}
            message={statusMessage}
            isGenerating={isGenerating}
          />
        )}

        {/* Gallery */}
        <ImageGallery images={gallery} onDelete={handleDeleteImage} />
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-gray-500">
          <p>
            Built with Next.js 14, Transformers.js, ONNX Runtime, and WebGPU
          </p>
          <p className="mt-2">
            No backend • No API keys • 100% browser-based • Open source
          </p>
        </div>
      </footer>
    </div>
  );
}

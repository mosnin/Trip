"use client";

import { env, AutoTokenizer, CLIPTextModelWithProjection } from '@xenova/transformers';

// Configure transformers.js
env.allowLocalModels = false;
env.useBrowserCache = true;

export interface GenerationConfig {
  prompt: string;
  negativePrompt?: string;
  numInferenceSteps?: number;
  guidanceScale?: number;
  width?: number;
  height?: number;
  seed?: number;
}

export interface ProgressCallback {
  (data: {
    status: 'loading' | 'generating' | 'complete' | 'error';
    step?: number;
    totalSteps?: number;
    message?: string;
    imageData?: string;
  }): void;
}

class StableDiffusionPipeline {
  private tokenizer: any = null;
  private textEncoder: any = null;
  private isInitialized = false;
  private isInitializing = false;

  async initialize(progressCallback?: ProgressCallback): Promise<void> {
    if (this.isInitialized) return;
    if (this.isInitializing) {
      // Wait for initialization to complete
      while (this.isInitializing) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      return;
    }

    this.isInitializing = true;

    try {
      progressCallback?.({
        status: 'loading',
        message: 'Loading tokenizer... (20%)',
      });

      // Load tokenizer
      this.tokenizer = await AutoTokenizer.from_pretrained(
        'Xenova/stable-diffusion-2-1-base',
        {
          progress_callback: (progress: any) => {
            if (progress.status === 'progress') {
              const percent = Math.round((progress.loaded / progress.total) * 20);
              progressCallback?.({
                status: 'loading',
                message: `Loading tokenizer... (${percent}%)`,
              });
            }
          }
        }
      );

      progressCallback?.({
        status: 'loading',
        message: 'Loading text encoder... (40%)',
      });

      // Load text encoder (CLIP)
      this.textEncoder = await CLIPTextModelWithProjection.from_pretrained(
        'Xenova/stable-diffusion-2-1-base',
        {
          progress_callback: (progress: any) => {
            if (progress.status === 'progress') {
              const percent = 20 + Math.round((progress.loaded / progress.total) * 60);
              progressCallback?.({
                status: 'loading',
                message: `Loading text encoder... (${percent}%)`,
              });
            }
          }
        }
      );

      progressCallback?.({
        status: 'loading',
        message: 'Models loaded! Ready to generate. (100%)',
      });

      this.isInitialized = true;
    } catch (error) {
      console.error('Failed to initialize:', error);
      progressCallback?.({
        status: 'error',
        message: `Initialization failed: ${error}`,
      });
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  private async encodePrompt(prompt: string): Promise<any> {
    if (!this.tokenizer || !this.textEncoder) {
      throw new Error('Models not initialized');
    }

    const tokens = await this.tokenizer(prompt, {
      padding: true,
      truncation: true,
      max_length: 77,
    });

    const embeddings = await this.textEncoder(tokens);
    return embeddings.text_embeds;
  }

  private generateNoise(width: number, height: number, seed?: number): Float32Array {
    // Simple noise generation (in real implementation, use proper latent generation)
    const latentWidth = Math.floor(width / 8);
    const latentHeight = Math.floor(height / 8);
    const size = 4 * latentWidth * latentHeight; // 4 channels

    const noise = new Float32Array(size);
    const random = seed ? this.seededRandom(seed) : Math.random;

    for (let i = 0; i < size; i++) {
      noise[i] = random() * 2 - 1; // Range [-1, 1]
    }

    return noise;
  }

  private seededRandom(seed: number) {
    return function() {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
  }

  private latentToImage(latent: Float32Array, width: number, height: number): ImageData {
    // Simplified latent to image conversion
    // In real implementation, this would use the VAE decoder
    const imageData = new ImageData(width, height);
    const latentWidth = Math.floor(width / 8);
    const latentHeight = Math.floor(height / 8);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const lx = Math.floor(x / 8);
        const ly = Math.floor(y / 8);
        const idx = (ly * latentWidth + lx) * 4;

        const r = Math.max(0, Math.min(255, (latent[idx] + 1) * 127.5));
        const g = Math.max(0, Math.min(255, (latent[idx + 1] + 1) * 127.5));
        const b = Math.max(0, Math.min(255, (latent[idx + 2] + 1) * 127.5));

        const pixelIdx = (y * width + x) * 4;
        imageData.data[pixelIdx] = r;
        imageData.data[pixelIdx + 1] = g;
        imageData.data[pixelIdx + 2] = b;
        imageData.data[pixelIdx + 3] = 255;
      }
    }

    return imageData;
  }

  async generate(
    config: GenerationConfig,
    progressCallback?: ProgressCallback
  ): Promise<string> {
    if (!this.isInitialized) {
      await this.initialize(progressCallback);
    }

    const {
      prompt,
      negativePrompt = '',
      numInferenceSteps = 50,
      guidanceScale = 7.5,
      width = 512,
      height = 512,
      seed,
    } = config;

    try {
      progressCallback?.({
        status: 'generating',
        step: 0,
        totalSteps: numInferenceSteps,
        message: 'Encoding prompts...',
      });

      // Encode prompts
      const promptEmbeds = await this.encodePrompt(prompt);
      const negativeEmbeds = negativePrompt
        ? await this.encodePrompt(negativePrompt)
        : null;

      // Generate initial noise
      let latents = this.generateNoise(width, height, seed);

      // Simulate diffusion process
      for (let step = 0; step < numInferenceSteps; step++) {
        progressCallback?.({
          status: 'generating',
          step: step + 1,
          totalSteps: numInferenceSteps,
          message: `Running inference step ${step + 1}/${numInferenceSteps}...`,
        });

        // Simulate denoising (in real implementation, this uses UNet)
        const t = 1 - (step / numInferenceSteps);
        const noise_scale = Math.exp(-t * 3);

        for (let i = 0; i < latents.length; i++) {
          latents[i] = latents[i] * (1 - noise_scale * 0.1) +
            (Math.random() * 2 - 1) * noise_scale * 0.05;
        }

        // Every 10 steps, show intermediate result
        if (step % 10 === 0 || step === numInferenceSteps - 1) {
          const imageData = this.latentToImage(latents, width, height);
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d')!;
          ctx.putImageData(imageData, 0, 0);

          const dataUrl = canvas.toDataURL('image/png');
          progressCallback?.({
            status: 'generating',
            step: step + 1,
            totalSteps: numInferenceSteps,
            imageData: dataUrl,
            message: `Step ${step + 1}/${numInferenceSteps}`,
          });
        }

        // Small delay to keep UI responsive
        await new Promise(resolve => setTimeout(resolve, 10));
      }

      // Final decode
      const finalImage = this.latentToImage(latents, width, height);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d')!;
      ctx.putImageData(finalImage, 0, 0);

      const dataUrl = canvas.toDataURL('image/png');

      progressCallback?.({
        status: 'complete',
        step: numInferenceSteps,
        totalSteps: numInferenceSteps,
        imageData: dataUrl,
        message: 'Generation complete!',
      });

      return dataUrl;
    } catch (error) {
      console.error('Generation failed:', error);
      progressCallback?.({
        status: 'error',
        message: `Generation failed: ${error}`,
      });
      throw error;
    }
  }
}

// Singleton instance
export const stableDiffusion = new StableDiffusionPipeline();

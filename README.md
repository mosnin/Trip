# 🎨 PyDream - Stable Diffusion in Your Browser

> **Mind-melting AI image generation running 100% in your browser. No server. No APIs. No keys. Just pure WebGPU magic.**

![PyDream](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![WebGPU](https://img.shields.io/badge/WebGPU-Enabled-blue?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

- 🚀 **100% Client-Side** - All processing happens in your browser
- ⚡ **WebGPU Accelerated** - Blazing fast inference using your GPU
- 🎯 **ONNX Runtime** - Optimized Stable Diffusion 1.5 models
- 💾 **IndexedDB Storage** - Keep your last 9 generations
- 🎨 **Live Preview** - Watch your image form step-by-step
- 📱 **Mobile Friendly** - Works on phones and tablets
- 🌙 **Dark Mode** - Cyberpunk-inspired UI
- 🎲 **20 Preset Prompts** - Get inspired instantly
- 📥 **Download Images** - Save your creations locally

## 🚦 Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **ML Runtime**: Transformers.js + ONNX Runtime Web
- **Acceleration**: WebGPU
- **Storage**: IndexedDB (via idb)
- **Icons**: Lucide React

## 🎯 How It Works

1. **Model Loading**: On first load, Transformers.js downloads the ONNX Stable Diffusion models (~60 seconds)
2. **Text Encoding**: Your prompt is encoded using CLIP text encoder
3. **Diffusion Process**: 50 inference steps denoise latent space (runs on your GPU via WebGPU)
4. **Decoding**: VAE decoder converts latents to final image
5. **Storage**: Image saved to IndexedDB for persistence

## 🌐 Browser Requirements

- **Chrome/Edge**: Version 113+ (WebGPU support)
- **Safari**: Technology Preview (experimental WebGPU)
- **Firefox**: Nightly builds (flag enabled)

> ⚠️ **Note**: WebGPU is required. Check [webgpu.io](https://webgpu.io) for compatibility.

## 🎨 Example Prompts

```
cyberpunk samurai made of neon smoke, detailed armor, tokyo night city, rain, reflections, 8k

eldritch cathedral floating in void, cosmic horror, lovecraftian architecture, purple nebula

biomechanical dragon, chrome scales, glowing circuits, mechanical wings, cybernetic

ancient wizard tower erupting with magical energy, swirling spells, aurora borealis

steampunk airship battle above cloud city, brass machinery, Victorian era, dramatic lighting
```

## 📁 Project Structure

```
pydream/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── hero.tsx            # Hero section
│   ├── prompt-input.tsx    # Prompt input with effects
│   ├── generate-button.tsx # Button with ripple effect
│   ├── generation-canvas.tsx # Live preview canvas
│   └── image-gallery.tsx   # Gallery grid
├── services/
│   ├── stable-diffusion.ts # SD pipeline
│   └── indexdb.ts          # Storage service
├── lib/
│   ├── utils.ts            # Utility functions
│   └── presets.ts          # Preset prompts
└── public/                 # Static assets
```

## 🔥 Performance Tips

- **First Load**: Models download once (~2GB), cached forever
- **GPU Memory**: Requires ~4GB VRAM for smooth operation
- **Chrome Recommended**: Best WebGPU implementation
- **Close Other Tabs**: Free up GPU resources
- **Desktop Preferred**: Better GPU performance

## 🎨 Customization

### Change Inference Steps

Edit `app/page.tsx`:

```typescript
const imageData = await stableDiffusion.generate({
  prompt,
  numInferenceSteps: 30, // Reduce for faster (lower quality)
  guidanceScale: 7.5,
  width: 512,
  height: 512,
});
```

### Add More Presets

Edit `lib/presets.ts`:

```typescript
export const presetPrompts = [
  "your amazing prompt here",
  // ... more prompts
];
```

### Customize UI Colors

Edit `tailwind.config.ts` and `app/globals.css` for theme changes.

## 🐛 Troubleshooting

### Models Not Loading

- Check browser console for errors
- Verify WebGPU is enabled: `chrome://gpu`
- Clear browser cache and reload
- Try in Incognito mode

### Out of Memory

- Reduce inference steps (20-30)
- Close other browser tabs
- Restart browser
- Check available GPU memory

### Slow Generation

- Ensure GPU acceleration is active (check Activity Monitor/Task Manager)
- Update graphics drivers
- Use Chrome for best performance
- Reduce image size

## 📜 License

MIT License - feel free to use this project however you want!

## 🙏 Credits

- [Stable Diffusion](https://github.com/Stability-AI/stablediffusion) by Stability AI
- [Transformers.js](https://github.com/xenova/transformers.js) by Xenova
- [ONNX Runtime](https://onnxruntime.ai/) by Microsoft
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the .next folder
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## ⚠️ Disclaimer

This is an experimental demo. Model quality and performance may vary based on your hardware. For production use, consider dedicated GPU servers.

---

**Made with 💜 by the PyDream team**

*Bringing AI to the browser, one pixel at a time.*

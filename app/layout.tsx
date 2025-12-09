import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "PyDream - Stable Diffusion in Your Browser",
  description: "Run Stable Diffusion 1.5 entirely in your browser with WebGPU acceleration. No server, no API keys, just pure client-side AI magic.",
  keywords: ["stable diffusion", "webgpu", "onnx", "ai", "browser", "image generation"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-black text-white antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

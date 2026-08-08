"use client";

import { useState, useRef } from "react";

const DPI = 300;

const PAPER_DIMENSIONS: Record<string, { w: number, h: number }> = {
  "A4": { w: Math.round(8.27 * DPI), h: Math.round(11.69 * DPI) },
  "Letter": { w: Math.round(8.5 * DPI), h: Math.round(11 * DPI) },
  "Legal": { w: Math.round(8.5 * DPI), h: Math.round(14 * DPI) },
};

const PHOTO_DIMENSIONS: Record<string, { w: number, h: number }> = {
  "2x2": { w: 2 * DPI, h: 2 * DPI },
  "1x1": { w: 1 * DPI, h: 1 * DPI },
  "wallet": { w: Math.round(2.5 * DPI), h: Math.round(3.5 * DPI) },
};

const PRICE_PER_QUADRANT = 7; 

export default function Home() {
  const [paperSize, setPaperSize] = useState("A4");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [targetSize, setTargetSize] = useState("2x2");
  const [quantity, setQuantity] = useState(4);
  
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [activeQuadrants, setActiveQuadrants] = useState<number>(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateGrid = async () => {
    if (!imageFile) {
      alert("Please upload an image first.");
      return;
    }
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const paper = PAPER_DIMENSIONS[paperSize];
    const photo = PHOTO_DIMENSIONS[targetSize];
    
    canvas.width = paper.w;
    canvas.height = paper.h;

    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const img = new Image();
    img.src = URL.createObjectURL(imageFile);
    await new Promise((resolve) => (img.onload = resolve));

    const margin = DPI * 0.5; 
    const gap = Math.round(DPI * 0.1); 
    
    const availableWidth = paper.w - (margin * 2);
    const cols = Math.floor(availableWidth / (photo.w + gap));

    for (let i = 0; i < quantity; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      
      const x = margin + col * (photo.w + gap);
      const y = margin + row * (photo.h + gap);
      
      if (y + photo.h > paper.h - margin) {
        alert("Not enough space on the paper for all quantities!");
        break;
      }

      ctx.drawImage(img, x, y, photo.w, photo.h);
      
      ctx.strokeStyle = "#E5E7EB";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, photo.w, photo.h);
    }

    // --- AUTOMATIC PRICING SCANNER ---
    
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    
    const midX = Math.floor(canvas.width / 2);
    const midY = Math.floor(canvas.height / 2);
    
    let q1 = false, q2 = false, q3 = false, q4 = false;

    for (let i = 0; i < imgData.length; i += 16) {
      const pixelIndex = i / 4;
      const x = pixelIndex % canvas.width;
      const y = Math.floor(pixelIndex / canvas.width);

      const r = imgData[i];
      const g = imgData[i+1];
      const b = imgData[i+2];
      const a = imgData[i+3];

      if (a > 0 && (r < 250 || g < 250 || b < 250)) {
        if (x < midX && y < midY) q1 = true; 
        else if (x >= midX && y < midY) q2 = true; 
        else if (x < midX && y >= midY) q3 = true; 
        else if (x >= midX && y >= midY) q4 = true; 
      }

      if (q1 && q2 && q3 && q4) break; 
    }

    // Calculate Final Price
    let quadrantsUsed = 0;
    if (q1) quadrantsUsed++;
    if (q2) quadrantsUsed++;
    if (q3) quadrantsUsed++;
    if (q4) quadrantsUsed++;

    setActiveQuadrants(quadrantsUsed);
    setTotalPrice(quadrantsUsed * PRICE_PER_QUADRANT);
  };

  return (
    <main className="flex h-screen bg-[#F8F9FA] font-sans text-gray-900 overflow-hidden">
      {/* Sidebar Controls */}
      <aside className="w-80 bg-white border-r border-gray-100 p-8 flex flex-col gap-8 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 shrink-0 overflow-y-auto">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-black">Forma.</h1>
          <p className="text-sm text-gray-400 mt-1">Smart layout & pricing</p>
        </header>

        <div className="space-y-6 flex-1">
          {/* Paper Configuration */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Workspace</label>
            <select value={paperSize} onChange={(e) => setPaperSize(e.target.value)} className="w-full border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors cursor-pointer appearance-none">
              <option value="A4">A4 (8.27" x 11.69")</option>
              <option value="Letter">Letter (8.5" x 11")</option>
              <option value="Legal">Legal (8.5" x 14")</option>
            </select>
          </div>

          {/* Upload Area */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Asset</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer group relative">
              <div className="text-gray-400 group-hover:text-black mb-2">
                 <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
              <span className="text-sm font-medium cursor-pointer block truncate px-2">{imageFile ? imageFile.name : "Click to upload image"}</span>
            </div>
          </div>
          
          {/* Output Settings */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Output Specs</label>
            <div className="flex gap-3">
              <select value={targetSize} onChange={(e) => setTargetSize(e.target.value)} className="w-full border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors cursor-pointer appearance-none">
                <option value="2x2">2x2 Inch</option>
                <option value="1x1">1x1 Inch</option>
                <option value="wallet">Wallet Size</option>
              </select>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={1} className="w-20 border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors text-center" />
            </div>
          </div>

          {/* Dynamic Pricing Display */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm text-gray-500 font-medium">Quadrants Used:</span>
              <span className="text-sm font-bold">{activeQuadrants} / 4</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500 font-medium">Total Cost:</span>
              <span className="text-xl font-extrabold text-green-600">₱{totalPrice}.00</span>
            </div>
          </div>
        </div>

        <button onClick={generateGrid} className="w-full bg-black text-white py-3.5 rounded-lg font-semibold hover:bg-gray-800 active:scale-[0.98] transition-all shadow-md">
          Generate Grid
        </button>
      </aside>

      {/* Preview Area */}
      <section className="flex-1 flex items-center justify-center p-8 lg:p-12 overflow-hidden bg-gray-200 relative">
        <canvas 
          ref={canvasRef} 
          className="bg-white shadow-2xl max-w-full max-h-full object-contain"
          style={{ aspectRatio: "1 / 1.414" }}
        />
        
        {activeQuadrants > 0 && (
          <div 
            className="absolute inset-0 pointer-events-none mx-auto border-gray-300/30" 
            style={{ width: canvasRef.current?.clientWidth, height: canvasRef.current?.clientHeight }}
          >
            <div className="absolute top-1/2 left-0 right-0 h-px bg-blue-500/20"></div>
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-blue-500/20"></div>
          </div>
        )}
      </section>
    </main>
  );
}
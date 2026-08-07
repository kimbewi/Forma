export default function Home() {
  return (
    <main className="flex h-screen bg-[#F8F9FA] font-sans text-gray-900 overflow-hidden">
      {/* Sidebar Controls - Clean and Minimal */}
      <aside className="w-80 bg-white border-r border-gray-100 p-8 flex flex-col gap-8 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-black">Forma.</h1>
          <p className="text-sm text-gray-400 mt-1">Smart layout & pricing</p>
        </header>

        <div className="space-y-6 flex-1">
          {/* Paper Configuration */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Workspace</label>
            <select className="w-full border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors cursor-pointer appearance-none">
              <option value="A4">A4 (8.27" x 11.69")</option>
              <option value="Letter">Letter (8.5" x 11")</option>
              <option value="Legal">Legal (8.5" x 14")</option>
            </select>
          </div>

          {/* Upload Area - Illustrative dashed box */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Asset</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer group">
              <div className="text-gray-400 group-hover:text-black mb-2">
                 <svg className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <input type="file" accept="image/*" className="hidden" id="file-upload" />
              <label htmlFor="file-upload" className="text-sm font-medium cursor-pointer">Click to upload image</label>
            </div>
          </div>
          
          {/* Output Settings */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Output Specs</label>
            <div className="flex gap-3">
              <select className="w-full border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors cursor-pointer appearance-none">
                <option value="2x2">2x2 Inch</option>
                <option value="1x1">1x1 Inch</option>
                <option value="wallet">Wallet Size</option>
              </select>
              <input 
                type="number" 
                defaultValue={4} 
                min={1} 
                className="w-20 border-b-2 border-gray-100 pb-2 text-sm bg-transparent focus:border-black outline-none transition-colors text-center" 
                title="Quantity"
              />
            </div>
          </div>
        </div>

        <button className="w-full bg-black text-white py-3.5 rounded-lg font-semibold hover:bg-gray-800 active:scale-[0.98] transition-all shadow-md">
          Generate Grid
        </button>
      </aside>

      {/* Preview Area */}
      <section className="flex-1 flex items-center justify-center p-12 overflow-auto">
        {/* Mock A4 Paper Canvas */}
        <div className="bg-white shadow-2xl w-[595px] h-[842px] flex flex-col items-center justify-center border border-gray-200 transition-all">
          <div className="w-16 h-16 border-4 border-gray-100 border-t-gray-300 rounded-full animate-spin mb-4 hidden"></div>
          <span className="text-gray-400 text-sm font-medium tracking-wide">Layout Preview</span>
        </div>
      </section>
    </main>
  );
}
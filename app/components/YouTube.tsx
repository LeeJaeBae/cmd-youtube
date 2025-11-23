export default function YouTube() {
  return (
    <section id="youtube" className="py-32 bg-black text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">YouTube</h2>
            <p className="text-gray-400 text-xl">
              개발자 바이브, 최신 IT 이슈, 그리고 코딩 라이브.
            </p>
          </div>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 md:mt-0 inline-flex items-center font-bold text-lg hover:text-gray-300 transition-colors"
          >
            채널 보러가기
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Placeholder for Video 1 */}
          <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-colors group cursor-pointer relative">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                       <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
             </div>
             <div className="absolute bottom-6 left-6 right-6">
                <p className="text-lg font-bold truncate">최신 개발 트렌드 2025</p>
             </div>
          </div>

          {/* Placeholder for Video 2 */}
          <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-gray-600 transition-colors group cursor-pointer relative">
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/10 rounded-full backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-8 h-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                       <path d="M8 5v14l11-7z" />
                    </svg>
                </div>
             </div>
             <div className="absolute bottom-6 left-6 right-6">
                <p className="text-lg font-bold truncate">AI 코딩 어시스턴트 활용법</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

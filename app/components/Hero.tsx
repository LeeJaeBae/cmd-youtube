export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 pb-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="opacity-0 animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-tight text-gray-900 dark:text-white">
            Code, <br className="md:hidden" />
            <span className="text-accent inline-block transform hover:scale-105 transition-transform duration-300 cursor-default">Vibe</span>, 
            <br className="md:hidden" /> Future.
          </h1>
        </div>
        
        <div className="opacity-0 animate-fade-in-up-delay">
          <p className="text-xl md:text-3xl font-medium text-gray-500 mb-12 leading-relaxed max-w-2xl mx-auto">
            개발자의 감각을 깨우는 <br className="md:hidden" />
            새로운 인사이트를 만나보세요.
          </p>
        </div>

        <div className="opacity-0 animate-fade-in-up-delay-2">
          <a
            href="#lectures"
            className="inline-block bg-[#3182F6] dark:bg-[#3182F6] text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-[#1b64da] hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-blue-500/30"
          >
            시작하기
          </a>
          <p className="mt-6 text-sm text-gray-400 font-medium">
            CMD와 함께하는 여정
          </p>
        </div>
      </div>
    </section>
  );
}

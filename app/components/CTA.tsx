export default function CTA() {
  return (
    <section className="py-32 bg-background">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-gray-50 dark:bg-gray-900 rounded-[2.5rem] p-16 md:p-24 text-center relative overflow-hidden">
           {/* Decorational circles */}
           <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-100 dark:bg-blue-900/30 rounded-full blur-3xl opacity-60"></div>
           <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-green-100 dark:bg-green-900/30 rounded-full blur-3xl opacity-60"></div>

          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 relative z-10 tracking-tight">
            준비되셨나요?
          </h2>
          <p className="text-xl text-gray-500 mb-12 relative z-10 max-w-2xl mx-auto leading-relaxed">
            CMD와 함께라면 복잡한 개발도 <br className="hidden md:block"/>
            직관적이고 즐거운 경험이 됩니다.
          </p>
          <div className="relative z-10">
             <button disabled className="bg-gray-200 dark:bg-gray-800 text-gray-400 px-8 py-4 rounded-2xl font-bold text-lg cursor-not-allowed">
                오픈 준비중입니다
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ComingSoon() {
  return (
    <section className="py-32 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2 text-center lg:text-left">
            <span className="text-[#3182F6] font-bold text-lg mb-4 block">Next Step</span>
            <h2 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight text-gray-900 dark:text-white">
              더 큰 성장을 위한<br />
              <span className="text-gray-400">새로운 도약</span>
            </h2>
            <p className="text-xl text-gray-500 mb-12 leading-relaxed">
              단순한 강의 시청을 넘어,<br />
              커뮤니티와 멘토링이 결합된 올인원 플랫폼.
            </p>
            <div className="flex justify-center lg:justify-start gap-4">
               <div className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
               <div className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
               <div className="h-2 w-2 rounded-full bg-gray-300 dark:bg-gray-700"></div>
            </div>
          </div>
          
          <div className="lg:w-1/2 relative">
             {/* Abstract UI Representation */}
             <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] p-8 shadow-2xl border border-gray-100 dark:border-gray-800 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center space-x-4 mb-8">
                   <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800"></div>
                   <div className="space-y-2">
                      <div className="w-32 h-4 bg-gray-100 dark:bg-gray-800 rounded-full"></div>
                      <div className="w-20 h-3 bg-gray-50 dark:bg-gray-900 rounded-full"></div>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="w-full h-32 bg-blue-50 dark:bg-blue-900/20 rounded-2xl"></div>
                   <div className="flex space-x-4">
                      <div className="w-1/2 h-24 bg-green-50 dark:bg-green-900/20 rounded-2xl"></div>
                      <div className="w-1/2 h-24 bg-purple-50 dark:bg-purple-900/20 rounded-2xl"></div>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}

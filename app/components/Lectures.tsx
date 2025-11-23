export default function Lectures() {
  const lectures = [
    {
      title: "Next.js 15 Masterclass",
      description: "최신 Next.js 기능을 활용한 풀스택 개발 가이드.",
      status: "Coming Soon",
      color: "bg-blue-50 dark:bg-blue-900/20",
      iconColor: "text-blue-500"
    },
    {
      title: "AI Driven Development",
      description: "AI 도구를 활용하여 개발 생산성을 10배 높이는 방법.",
      status: "Coming Soon",
      color: "bg-green-50 dark:bg-green-900/20",
      iconColor: "text-green-500"
    },
    {
      title: "Modern UI/UX Design",
      description: "개발자를 위한 실전 디자인 시스템 구축.",
      status: "Coming Soon",
      color: "bg-purple-50 dark:bg-purple-900/20",
      iconColor: "text-purple-500"
    },
  ];

  return (
    <section id="lectures" className="py-32 bg-gray-50 dark:bg-[#121212]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white">
            Lectures
          </h2>
          <p className="text-xl text-gray-500">
            개발의 깊이를 더하는 프리미엄 강의
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lectures.map((lecture, index) => (
            <div
              key={index}
              className="toss-card bg-background rounded-[2rem] p-10 border border-transparent shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden"
            >
              <div className={`w-16 h-16 rounded-2xl mb-8 flex items-center justify-center ${lecture.color}`}>
                 <span className={`text-2xl font-bold ${lecture.iconColor}`}>
                   {index + 1}
                 </span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                {lecture.title}
              </h3>
              <p className="text-gray-500 leading-relaxed mb-8 text-lg">
                {lecture.description}
              </p>
              <span className="inline-block px-4 py-2 rounded-full bg-gray-100 dark:bg-gray-800 text-sm font-bold text-gray-500">
                {lecture.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

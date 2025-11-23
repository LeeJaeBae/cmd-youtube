export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900 dark:text-white">
          함께 성장하고 싶다면
        </h2>
        
        <a 
          href="mailto:contact@cmd.dev"
          className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white hover:text-[#3182F6] transition-colors"
        >
          contact@cmd.dev
        </a>

        <div className="mt-16 flex justify-center gap-6">
          {['YouTube', 'Instagram', 'GitHub'].map((social) => (
            <a
              key={social}
              href="#"
              className="px-6 py-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

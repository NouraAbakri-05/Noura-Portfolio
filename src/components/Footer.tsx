export default function Footer({ locale: _locale }: { locale?: string } = {}) {
  return (
    <footer className="px-6 py-10 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold">Noura Abakri</p>
            <p className="text-gray-500 text-sm mt-1">Embedded Systems • IoT • AI</p>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <a
              href="mailto:abakrinoura1@gmail.com"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              Email
            </a>

            <a
              href="https://github.com/NouraAbakri-05"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/noura-abakri-17a952277/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-7 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Noura Abakri. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

export default function Footer() {
  return (
    <footer className="relative w-full bg-zinc-950 border-t border-orange-500/20 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-40 w-[60%] rounded-full bg-orange-600/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            {/* Logo added here */}
            <div className="inline-flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Out Doers Logo" className="h-12 w-12 rounded-full object-cover" />
              <span className="text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
                Out Doers
              </span>
            </div>
            <p className="max-w-sm text-sm text-gray-400 leading-relaxed">
              Capturing the raw beauty of high-altitude adventures. Direction, cinematography, and post-production for extreme sports.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition">Videography</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Photography</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Color Grading</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-200 mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-orange-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Expeditions</a></li>
              <li><a href="#" className="hover:text-orange-400 transition">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-sm text-gray-500">
            © {new Date().getFullYear()} Out Doers. All rights reserved.
          </span>

          <div className="flex items-center gap-5">
            <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-orange-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="YouTube" className="text-gray-400 hover:text-orange-400 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
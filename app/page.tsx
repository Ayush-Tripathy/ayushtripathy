import TechStack from "@/components/tech-stack";
import TechVisualization from "@/components/tech-visualization";
import ThemeToggle from "@/components/theme-toggle";
import { Briefcase, Download, Fingerprint, MapPin, Share2 } from "lucide-react";

export default function Home() {
  const techStack = [
    "React",
    "Next.js",
    "Sveltekit",
    "TypeScript",
    "Node.js",
    "C",
    "Python",
    "AWS",
  ];

  return (
    <div className="bg-gray-100 dark:bg-[#0D0D12] text-gray-900 dark:text-gray-100 transition-colors duration-300 relative overflow-x-hidden min-h-screen">
      <div className="noise-bg"></div>

      {/* Floating SVG decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
        <svg
          className="absolute -top-10 -left-10 w-64 h-64 text-primary opacity-10 animate-float"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="none"
            stroke="currentColor"
            strokeDasharray="2 2"
            strokeWidth="0.5"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.2"
          />
          <line
            x1="50"
            y1="0"
            x2="50"
            y2="100"
            stroke="currentColor"
            strokeWidth="0.2"
          />
          <line
            x1="0"
            y1="50"
            x2="100"
            y2="50"
            stroke="currentColor"
            strokeWidth="0.2"
          />
        </svg>

        <svg
          className="absolute bottom-20 -right-20 w-96 h-96 text-primary opacity-10 animate-float-delayed"
          viewBox="0 0 200 200"
        >
          <path
            d="M20,100 L180,100 M100,20 L100,180"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          <circle cx="20" cy="100" r="3" fill="currentColor" />
          <circle cx="180" cy="100" r="3" fill="currentColor" />
          <circle cx="100" cy="20" r="3" fill="currentColor" />
          <circle cx="100" cy="180" r="3" fill="currentColor" />
          <rect
            x="70"
            y="70"
            width="60"
            height="60"
            fill="none"
            stroke="currentColor"
            strokeDasharray="4 4"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex items-center justify-center p-4 lg:p-12 gap-2">
        <div className="hairline-grid w-full max-w-6xl mx-auto border border-gray-300 dark:border-gray-700 bg-transparent">
          {/* Block 1 - Identity */}
          <div className="col-span-12 lg:col-span-7 lg:row-span-6 bg-white dark:bg-[#1A1A22] p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-50">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-gray-400 dark:text-gray-500">
                BLK-01 // IDENTITY
              </span>
            </div>
            <div>
              <h2 className="font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold tracking-widest uppercase mb-4 text-gray-500 dark:text-gray-400">
                Developer
              </h2>
              <h1 className="text-6xl lg:text-7xl font-bold leading-[1] tracking-tight mb-2 text-gray-900 dark:text-white">
                Ayush
                <br />
                Tripathy
              </h1>
            </div>
            <div className="flex items-center gap-4 mt-8">
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                <Fingerprint className="text-gray-500 dark:text-gray-400 text-xl" />
              </div>
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-gray-600 dark:text-gray-300">
                ID: 547-DEV-9088
              </span>
            </div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-l border-t border-gray-300 dark:border-gray-700"></div>
          </div>

          {/* Block 2 - Tech Visualization */}
          <div className="col-span-12 lg:col-span-5 lg:row-span-6 bg-white dark:bg-[#15151a] relative flex flex-col border-l-0 lg:border-l-0">
            <div className="absolute inset-0 bg-grid-pattern bg-size-[20px_20px] opacity-30"></div>
            <div className="relative flex-grow flex items-center justify-center overflow-hidden cursor-crosshair group">
              <TechVisualization />
            </div>
            <div className="border-t border-gray-300 dark:border-gray-700 p-4 bg-white dark:bg-[#1A1A22] z-10 flex justify-between items-center">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                FIG. 01 — MEMORY
              </span>
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            </div>
          </div>

          {/* Block 3 - Statement */}
          <div className="col-span-12 lg:col-span-7 lg:row-span-4 bg-white dark:bg-[#1A1A22] p-8 lg:p-12 flex flex-col justify-center relative">
            <div className="absolute top-0 right-0 p-4 opacity-50">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-gray-400 dark:text-gray-500">
                BLK-02 // STATEMENT
              </span>
            </div>
            <p className="text-2xl lg:text-3xl font-light leading-tight text-gray-800 dark:text-gray-200">
              Join me at the intersection of{" "}
              <span className="font-bold text-primary relative inline-block">
                design
                <svg
                  className="absolute w-full h-2 bottom-0 left-0 text-primary opacity-20"
                  viewBox="0 0 100 10"
                >
                  <rect width="100" height="10" fill="currentColor" />
                </svg>
              </span>{" "}
              and <span className="font-bold text-primary">code</span>.
            </p>
            <div className="w-16 h-1 bg-primary mt-6"></div>
          </div>

          {/* Block 4 - Data */}
          <div className="col-span-12 lg:col-span-5 lg:row-span-6 bg-white dark:bg-[#1A1A22] p-8 flex flex-col justify-center space-y-8 relative">
            <div className="absolute top-0 right-0 p-4 opacity-50">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-gray-400 dark:text-gray-500">
                BLK-03 // DATA
              </span>
            </div>

            <div className="flex gap-4 group">
              <div className="mt-1 text-primary">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-1">
                  Role
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Full Stack Engineer, Creative Coder
                </p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="mt-1 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-1">
                  Base
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Bhubaneswar, India
                </p>
              </div>
            </div>

            <div className="flex gap-4 group">
              <div className="mt-1 text-primary">
                <Share2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-1">
                  Connect
                </h3>
                <div className="flex flex-col gap-1 text-sm">
                  <a
                    className="text-primary hover:underline hover:text-blue-400 transition-colors"
                    href="https://github.com/Ayush-Tripathy"
                    target="_blank"
                  >
                    github.com/Ayush-Tripathy
                  </a>
                  <a
                    className="text-primary hover:underline hover:text-blue-400 transition-colors"
                    href="https://linkedin.com/in/ayushtripathy547"
                    target="_blank"
                  >
                    linkedin.com/in/ayushtripathy547
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Block 5 - Tech Stack */}
          <div className="col-span-12 lg:col-span-7 lg:row-span-2 bg-white dark:bg-[#1A1A22] p-8 flex flex-col justify-center relative border-t-0 lg:border-t border-gray-300 dark:border-gray-700 lg:-mt-[1px]">
            <div className="absolute top-0 right-0 p-4 opacity-50">
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-gray-400 dark:text-gray-500">
                BLK-04 // STACK
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-jetbrains-mono)] text-sm font-bold uppercase mb-4 text-gray-900 dark:text-white">
              Tech Stack
            </h3>
            <TechStack techStack={techStack} />
          </div>

          {/* Block 6 - Download CTA */}
          <div className="col-span-12 lg:col-span-12 bg-primary text-white p-6 lg:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>
            <div className="flex items-center gap-6 z-10 w-full md:w-auto">
              <div className="w-12 h-12 bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/30">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-lg">
                  &lt;&gt;
                </span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Download Resume</h3>
                <p className="text-white/80 text-sm">
                  Grab a copy of my technical CV in PDF format.
                </p>
              </div>
            </div>
            <button className="z-10 bg-white text-primary hover:bg-gray-100 font-bold py-3 px-6 shadow-lg transition-transform transform flex items-center gap-2 w-full md:w-auto justify-center">
              <span>Download PDF</span>
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Theme Toggle */}
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>

      {/* Footer */}
      <div className="text-center pb-8 font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-gray-400 uppercase tracking-widest relative z-20">
        Designed &amp; Built by Ayush Tripathy © 2026
      </div>
    </div>
  );
}

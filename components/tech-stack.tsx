"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function TechStack({ techStack }: { techStack: string[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const visibleTags = techStack.slice(0, 4);
  const hiddenCount = techStack.length - 4;

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {/* Render visible tags */}
        {visibleTags.map((tech) => (
          <span
            key={tech}
            className="px-4 py-2 border border-gray-900 dark:border-gray-500 text-sm font-[family-name:var(--font-jetbrains-mono)] hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default"
          >
            {tech}
          </span>
        ))}

        {/* View All Button */}
        {hiddenCount > 0 && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 border border-gray-900/50 dark:border-gray-500/50 border-dashed text-sm font-[family-name:var(--font-jetbrains-mono)] text-gray-600 dark:text-gray-400 hover:border-gray-900 dark:hover:border-white hover:text-black dark:hover:text-white transition-colors cursor-pointer"
          >
            + {hiddenCount} more
          </button>
        )}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="relative w-full max-w-lg bg-white dark:bg-[#1A1A22] border border-gray-200 dark:border-gray-800 shadow-2xl p-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold font-[family-name:var(--font-sans)]">
                Tech Stack
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 text-gray-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 max-h-[60vh] overflow-y-auto">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 border border-gray-900 dark:border-gray-500 text-sm font-[family-name:var(--font-jetbrains-mono)] hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

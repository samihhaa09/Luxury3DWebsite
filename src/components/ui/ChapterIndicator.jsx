import { CHAPTERS } from '@/constants/chapters';

export function ChapterIndicator({ activeChapter }) {
  return (
    <aside
      aria-label="Scroll chapters"
      className="fixed right-5 lg:right-8 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-3"
    >
      {CHAPTERS.map((chapter, index) => {
        const isActive = index === activeChapter;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="group flex items-center gap-3 py-1"
          >
            <span
              className={`text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                isActive
                  ? 'text-espresso font-semibold opacity-100 translate-x-0'
                  : 'text-walnut/60 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0'
              }`}
            >
              {chapter.title}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 h-2 bg-terracotta'
                  : 'w-2 h-2 bg-terracotta/35 group-hover:bg-terracotta/70'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}

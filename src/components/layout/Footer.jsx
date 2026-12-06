export function Footer() {
  return (
    <footer className="relative z-10 px-6 sm:px-10 pb-12 pt-6">
      <div className="max-w-7xl mx-auto glass-panel rounded-3xl px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-editorial text-2xl font-medium text-espresso">
            TERRÁ ATELIER
          </p>
          <p className="text-xs tracking-[0.16em] uppercase text-walnut/75 mt-1">
            Milan · Mallorca · Kyoto — Spatial & Interior Architecture
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-xs tracking-[0.14em] uppercase text-walnut/80">
          <span>Bespoke Residences</span>
          <span className="text-terracotta">·</span>
          <span>3D Spatial Direction</span>
          <span className="text-terracotta">·</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

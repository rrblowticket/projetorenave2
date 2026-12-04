const StickyMobileCTA = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-black/10 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_rgba(0,0,0,0.14)] backdrop-blur md:hidden">
      <a
        href="#pricing"
        className="flex min-h-[52px] w-full items-center justify-center rounded-xl px-4 text-center text-[15px] font-extrabold uppercase tracking-wide transition-transform hover:scale-[1.01]"
        style={{
          backgroundColor: "hsl(var(--lp-lime))",
          color: "hsl(var(--lp-black))",
          boxShadow: "0 4px 0 hsl(var(--lp-lime-shadow))",
          fontFamily: "Montserrat, Inter, Lato, system-ui, sans-serif",
        }}
      >
        Ver planos e bônus incluídos
      </a>
    </div>
  );
};

export default StickyMobileCTA;

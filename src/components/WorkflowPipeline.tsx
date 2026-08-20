import { useEffect, useRef, useState } from "react";
import { pipeline } from "@/lib/site";

export function WorkflowPipeline() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const raw = (vh * 0.85 - rect.top) / (rect.height + vh * 0.3);
        setProgress(Math.min(1, Math.max(0, raw)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const activeIndex = Math.min(pipeline.length - 1, Math.floor(progress * pipeline.length));

  return (
    <div ref={ref} className="mt-16">
      {/* Track */}
      <div className="relative">
        <div aria-hidden className="absolute left-0 right-0 top-6 h-px bg-line" />
        <div
          aria-hidden
          className="absolute left-0 top-6 h-px bg-brand transition-[width] duration-300 ease-out"
          style={{ width: `${progress * 100}%` }}
        />

        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {pipeline.map((p, i) => {
            const reached = i <= activeIndex;
            return (
              <li key={p.no}>
                <span
                  className={`flex h-12 w-12 items-center justify-center border text-[0.7rem] font-semibold tracking-widest transition-colors duration-500 ${
                    reached ? "border-brand bg-brand text-white" : "border-line bg-background text-muted-foreground"
                  }`}
                >
                  {p.no}
                </span>
                <h3
                  className={`mt-5 text-[1.05rem] font-semibold tracking-tight transition-colors duration-500 ${
                    reached ? "text-brand" : "text-ink"
                  }`}
                >
                  {p.stage}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">{p.summary}</p>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ink/70">{p.detail}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

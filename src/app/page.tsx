"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

function CyclingWord() {
  const words = useMemo(
    () => ["ChatGPT", "Claude", "Gemini", "Grok", "Perplexity", "AI"] as const,
    [],
  );
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"steady" | "fading">("steady");

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setPhase("fading");
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("steady");
      }, 280);
    }, 1500);

    return () => window.clearInterval(intervalId);
  }, [words.length]);

  return (
    <span
      className={[
        "inline-flex items-center justify-start",
        "text-[#3b82f6] font-bold",
        // fixed width so the rest of the headline never shifts
        "min-w-[10ch]",
        "transition-opacity duration-300 ease-out",
        phase === "fading" ? "opacity-0" : "opacity-100",
      ].join(" ")}
      aria-label={words[index]}
    >
      {words[index]}
    </span>
  );
}

function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const [node, setNode] = useState<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!node) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) setIsInView(true);
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
  }, [node, options]);

  const ref = useCallback((el: T | null) => setNode(el), []);

  return { ref, isInView };
}

function Section({
  children,
  className = "",
  id,
  reveal = true,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  reveal?: boolean;
}) {
  const options = useMemo<IntersectionObserverInit>(
    () => ({
      threshold: 0.12,
      rootMargin: "0px 0px -20% 0px",
    }),
    [],
  );
  const { ref, isInView } = useInView<HTMLElement>(options);

  const show = reveal ? isInView : true;

  return (
    <section
      id={id}
      ref={ref}
      className={[
        "w-full",
        "transition-all duration-700 ease-out will-change-transform",
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
        className,
      ].join(" ")}
    >
      {children}
    </section>
  );
}

export default function Home() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <div className="w-full bg-[#000000] font-sans text-[#ffffff]">
      <div className="flex flex-col gap-20">
        {/* Section 1 — Hero */}
        <Section className="bg-[#000000]" reveal={false}>
          <div className="sticky top-0 z-10 border-b border-[#1e293b] bg-[#000000]/85 backdrop-blur">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
              <div className="text-lg font-bold tracking-tight text-[#ffffff]">
                VeLa
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="#login"
                  className="text-sm font-medium text-[#94a3b8] hover:text-[#ffffff]"
                >
                  Log in
                </a>
                <a
                  href="#get-started"
                  className="inline-flex h-10 items-center justify-center rounded-xl bg-[#ffffff] px-4 text-sm font-semibold text-[#000000] hover:bg-[#ffffff]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e293b]"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4 py-16 sm:px-6">
            <div className="w-full text-center">
              <div className="flex flex-row flex-wrap items-center justify-center gap-4 text-[clamp(2.5rem,6vw,6rem)] font-bold leading-none">
                <CyclingWord />
                <span className="text-[#ffffff]">is the new search engine.</span>
              </div>

              <p className="mx-auto mt-8 max-w-2xl text-pretty text-[1.2rem] leading-7 text-[#94a3b8]">
                Track, measure and fix how AI talks about your brand.
              </p>

              <div className="mx-auto mt-10 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row">
                <a
                  href="#demo"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl border border-[#3b82f6] px-5 text-sm font-semibold text-[#3b82f6] hover:bg-[#3b82f6]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e293b] sm:w-auto"
                >
                  Get a Demo
                </a>
                <a
                  id="get-started"
                  href="#get-started"
                  className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#ffffff] px-5 text-sm font-semibold text-[#000000] hover:bg-[#ffffff]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e293b] sm:w-auto"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </Section>

      {/* Section 2 */}
      <Section className="bg-[#000000]">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4 py-6 sm:px-6">
          <h2 className="text-balance text-center text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            100 million people ask AI every day.
          </h2>
        </div>
      </Section>

      {/* Section 3 */}
      <Section className="bg-[#000000]">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center justify-center px-4 py-6 sm:px-6">
          <div className="w-full text-center">
            <h2 className="mx-auto max-w-4xl text-balance text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              VeLa makes sure you come up.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-7 text-[#94a3b8] sm:text-lg">
              AI visibility tracking and optimization for brands and agencies in
              the GCC.
            </p>
            <div className="mt-8">
              <a
                href="#get-started"
                className="inline-flex h-12 items-center justify-center rounded-xl bg-[#ffffff] px-6 text-sm font-semibold text-[#000000] hover:bg-[#ffffff]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1e293b]"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Section 4 — Features */}
      <Section className="bg-[#111111]">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-center px-4 py-16 sm:px-6">
          <div className="w-full">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                A clean system for AI visibility.
              </h2>
              <p className="mt-4 text-pretty text-base leading-7 text-[#94a3b8] sm:text-lg">
                Built for teams that want to measure what models say—and improve
                it fast.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "VeLa Radar",
                  desc: "Track your AI score.",
                },
                {
                  title: "VeLa Foundation",
                  desc: "Fix your AI presence.",
                },
                {
                  title: "VeLa Boost",
                  desc: "Get recommended faster.",
                },
              ].map((f) => (
                <article
                  key={f.title}
                  className="rounded-2xl border border-[#1e293b] bg-[#0f172a] p-6"
                >
                  <h3 className="text-lg font-semibold tracking-tight">
                    <span className="text-[#3b82f6]">{f.title}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#94a3b8]">
                    {f.desc}
                  </p>
                  <div className="mt-6">
                    <a
                      href="#get-started"
                      className="inline-flex h-10 items-center justify-center rounded-xl border border-[#3b82f6] px-4 text-sm font-semibold text-[#3b82f6] hover:bg-[#3b82f6]/10"
                    >
                      Get Started
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Section 5 — Footer */}
      <Section className="bg-[#000000]">
        <footer className="mx-auto flex min-h-[60vh] w-full max-w-6xl items-end px-4 py-10 sm:px-6">
          <div className="w-full border-t border-[#1e293b] pt-6">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
              <div className="text-sm font-semibold tracking-tight text-[#ffffff]">
                VeLa
              </div>
              <div className="text-sm text-[#94a3b8]">
                © {year} VeLa. All rights reserved.
              </div>
            </div>
          </div>
        </footer>
      </Section>
      </div>
    </div>
  );
}

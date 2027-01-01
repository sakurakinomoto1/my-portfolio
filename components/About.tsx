import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-17.5">
      <div className="max-w-295 mx-auto px-7">
        <h2 className="font-display font-bold text-[2.1rem] mb-8">
          {" "}
          a little about me{" "}
        </h2>
        <div className="grid grid-cols-2 gap-7.5">
          <div className="bg-card p-7 border-2 border-dark rounded-2xl shadow-[6px_6px_0_var(--color-dark)]">
            <span className="font-mono text-xs uppercase tracking-wider text-accent-quaternary-deep">
              {" "}
              who i am{" "}
            </span>
            <p className="mt-3 text-[#43485f]">
              {" "}
              I love learning new tech and building fun projects! When I&apos;m
              not coding, you can usually find me binge-watching anime, baking,
              or lost in a good book.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 bg-accent-quinary border-2 border-dark rounded-xl shadow-hard-sm px-3.5 py-1.5">
              <Image
                src="/handheld.svg"
                alt=""
                width={34}
                height={20}
                className="shrink-0"
              />
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-[0.75rem] uppercase tracking-wider">
                  currently playing:
                </span>
                <span className="font-mono font-bold text-[0.8rem]">
                  Stardew Valley
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-background border-2 p-3.5 border-dark rounded-xl shadow-hard-sm">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-accent-quaternary-deep">
                studying
              </span>
              <strong className="block mt-1 text-[0.95rem]">
                Computer Science, UH
              </strong>
            </div>
            <div className="bg-background border-2 p-3.5 border-dark rounded-xl shadow-hard-sm">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-accent-quaternary-deep">
                role
              </span>
              <strong className="block mt-1 text-[0.95rem]">
                Senior Web Developer and Content Strategy Intern
              </strong>
            </div>
            <div className="bg-background border-2 p-3.5 border-dark rounded-xl shadow-hard-sm">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-accent-quaternary-deep">
                based in
              </span>
              <strong className="block mt-1 text-[0.95rem]">Houston, TX</strong>
            </div>
            <div className="bg-background border-2 p-3.5 border-dark rounded-xl shadow-hard-sm">
              <span className="font-mono text-[0.66rem] uppercase tracking-wider text-accent-quaternary-deep">
                currently
              </span>
              <strong className="block mt-1 text-[0.95rem]">
                Interning + SWE hunting
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

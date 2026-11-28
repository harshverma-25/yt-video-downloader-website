import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HOW_IT_WORKS_STEPS } from "@/lib/data";

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Reveal>
          <div>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F5F5F5] sm:text-3xl">
              How it works
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
              Three straightforward steps from launch to downloaded files.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={70}>
          <div className="glass-surface mt-10 grid divide-y divide-white/[0.08] rounded-[14px] md:grid-cols-3 md:divide-x md:divide-y-0">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div key={item.step} className="p-6 sm:p-7">
                <span className="inline-flex items-center rounded-[8px] border border-[#648BFF]/25 bg-[#648BFF]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#648BFF] tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="mt-3.5 text-base font-medium text-[#F5F5F5]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

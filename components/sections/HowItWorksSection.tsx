import { Container } from "@/components/ui/Container";
import { HOW_IT_WORKS_STEPS } from "@/lib/data";

export function HowItWorksSection() {
  return (
    <section className="border-b border-white/[0.08] py-16 sm:py-20">
      <Container>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#9298A5] sm:text-base">
            Three straightforward steps from launch to downloaded files.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-[12px] border border-white/[0.08] bg-[#141720] p-6"
            >
              <span className="inline-block font-mono text-xs font-semibold text-[#648BFF]">
                STEP {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold text-[#F5F5F5]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9298A5]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}


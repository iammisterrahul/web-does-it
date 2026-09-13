import { values } from "@/data/values";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/shared/reveal";

export function WhyUs() {
  return (
    <section className="bg-navy relative overflow-hidden py-20 text-white lg:py-28">
      <div aria-hidden="true" className="bg-dot-faint absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-52 -left-40 size-[40rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(0,107,255,0.5) 0%, rgba(0,107,255,0) 70%)",
        }}
      />

      <Container className="relative">
        <Eyebrow onDark>Why Choose Web Does It</Eyebrow>

        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-[2.25rem] leading-[1.08] font-extrabold text-balance sm:text-5xl lg:text-[3.5rem]">
            More Than Just
            <br className="hidden sm:block" /> Web Development
          </h2>
          <p className="text-navy-200 self-center text-base leading-relaxed sm:text-lg">
            We combine design, modern technology and an understanding of how
            businesses actually make money — so what we ship is fast, scalable,
            usable, and pointed at an outcome rather than a feature list.
          </p>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-5">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Reveal as="li" key={value.title} delay={index * 70}>
                <span
                  aria-hidden="true"
                  className="grid size-11 place-items-center rounded-xl bg-white/6 text-[#4f9bff] ring-1 ring-white/10 ring-inset"
                >
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-base font-bold text-balance">
                  {value.title}
                </h3>
                <p className="text-navy-200 mt-2 text-sm leading-relaxed">
                  {value.description}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Handwritten } from "@/components/shared/handwritten";

export function Cta({
  eyebrow = "Ready to Get Started?",
  title = "Let’s Build Something",
  accent = "Great Together.",
  description = "Have a project in mind? Tell us about it and we'll come back with an approach, a timeline and a straight answer on cost.",
}: {
  eyebrow?: string;
  title?: string;
  accent?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(120deg,#0050c4_0%,#006bff_48%,#0b7bff_100%)] py-20 text-white lg:py-24">
      <div aria-hidden="true" className="bg-dot-faint absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-32 size-[36rem] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 70%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <Eyebrow className="text-white/70">{eyebrow}</Eyebrow>
            <h2 className="mt-4 text-[2.25rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.25rem]">
              {title}
              <br />
              <span className="text-[#bcd8ff]">{accent}</span>
            </h2>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="onDark" size="lg">
                Contact Us
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="/contact?intent=quote"
                variant="onDarkOutline"
                size="lg"
              >
                Get a Free Quote
              </ButtonLink>
            </div>
          </div>

          <CursorGraphic />
        </div>
      </Container>
    </section>
  );
}

/** Decorative: the brand cursor on a glowing tile, with handwritten notes. */
function CursorGraphic() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto hidden aspect-square w-full max-w-[22rem] place-items-center md:grid"
    >
      <Handwritten className="absolute top-[4%] -right-6 text-2xl text-white/85">
        Our Expertise
      </Handwritten>
      <Handwritten className="absolute top-[44%] -left-10 text-2xl text-white/85">
        Your Idea
      </Handwritten>
      <Handwritten className="absolute -right-4 bottom-[8%] text-2xl text-white/85">
        Real Results
      </Handwritten>

      {/* curved arrows */}
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="absolute inset-0 size-full text-white/45"
      >
        <path
          d="M64 152c14-10 30-14 46-11"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 7"
        />
        <path
          d="M236 60c-10 12-22 22-35 29"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 7"
        />
        <path
          d="M244 252c-14-8-26-18-36-30"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="1 7"
        />
      </svg>

      <div className="animate-float relative grid size-[58%] place-items-center rounded-[28%] bg-gradient-to-br from-[#4f9bff] via-[#1b7bff] to-[#0052cc] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),inset_0_2px_0_rgba(255,255,255,0.4)]">
        <div className="absolute inset-[6%] rounded-[26%] ring-1 ring-white/25 ring-inset" />
        {/* The pointer from the Web Does It mark */}
        <svg viewBox="0 0 48 56" className="w-[42%] drop-shadow-lg" fill="#fff">
          <path
            d="M6.2 2.4a2.4 2.4 0 0 1 3.7-2l31.6 21.4a2.4 2.4 0 0 1-1 4.35l-13.2 2.1a2.4 2.4 0 0 0-1.7 1.14l-6.9 11.6a2.4 2.4 0 0 1-4.45-.85L6.2 2.4Z"
            transform="translate(2 3)"
          />
          <rect
            x="26.5"
            y="34.5"
            width="7.6"
            height="17"
            rx="3.2"
            transform="rotate(-31 26.5 34.5)"
          />
        </svg>
      </div>
    </div>
  );
}

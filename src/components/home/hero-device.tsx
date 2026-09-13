import Image from "next/image";
import { ArrowRight, MousePointer2, Rocket } from "lucide-react";

/**
 * Laptop + phone mockup drawn entirely in markup. Rendering it rather than
 * shipping a screenshot keeps it razor-sharp on every display, costs no image
 * bytes beyond the logo, and means the "product" inside the devices stays on
 * brand automatically. It is decorative, so it is hidden from assistive tech.
 */
export function HeroDevice() {
  return (
    <div aria-hidden="true" className="relative mt-10 select-none lg:mt-14">
      {/* Glow behind the devices */}
      <div
        className="pointer-events-none absolute -inset-x-10 -top-12 bottom-4 rounded-[3rem] opacity-90 blur-2xl"
        style={{
          background:
            "radial-gradient(60% 55% at 55% 40%, rgba(0,107,255,0.22) 0%, rgba(0,107,255,0) 70%)",
        }}
      />

      {/* ---------------- Laptop ---------------- */}
      <div className="relative mr-auto ml-0 w-[84%] sm:w-[86%]">
        <div className="rounded-t-[14px] bg-gradient-to-b from-[#dbe4f0] to-[#b9c6d8] p-[6px] shadow-[0_28px_60px_-30px_rgba(7,20,38,0.55)] sm:rounded-t-[18px] sm:p-2">
          <div className="bg-navy-deep relative aspect-[16/10] overflow-hidden rounded-[9px] sm:rounded-[11px]">
            <ScreenContent />
          </div>
        </div>
        {/* Lid base + hinge */}
        <div className="relative h-[10px] rounded-b-[4px] bg-gradient-to-b from-[#b9c6d8] to-[#9dadc2] sm:h-3">
          <div className="absolute top-1/2 left-1/2 h-[3px] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7d8ea6]/70" />
        </div>
        <div className="mx-auto h-[5px] w-[106%] max-w-none -translate-x-[3%] rounded-b-[10px] bg-gradient-to-b from-[#94a5bb] to-[#7c8ea6] opacity-90 sm:h-1.5" />
      </div>

      {/* ---------------- Phone ---------------- */}
      <div className="animate-float absolute right-0 bottom-[-9%] w-[23%] max-w-[148px] sm:bottom-[-11%]">
        <div className="rounded-[1.6rem] bg-gradient-to-b from-[#1d2a3d] to-[#0b1626] p-[3px] shadow-[0_26px_50px_-22px_rgba(7,20,38,0.7)] sm:rounded-[2rem] sm:p-1">
          <div className="bg-navy relative aspect-[9/19] overflow-hidden rounded-[1.4rem] sm:rounded-[1.7rem]">
            {/* notch */}
            <div className="bg-navy-deep absolute top-1.5 left-1/2 z-10 h-3 w-[38%] -translate-x-1/2 rounded-full" />
            <PhoneContent />
          </div>
        </div>
      </div>

      {/* ---------------- Floating UI cards ---------------- */}
      <div
        className="animate-float border-border/70 absolute -top-12 left-[7%] hidden items-center gap-2.5 rounded-2xl border bg-white/95 px-3.5 py-2.5 shadow-[0_18px_40px_-22px_rgba(7,20,38,0.5)] backdrop-blur-sm sm:flex"
        style={{ animationDelay: "-2.2s" }}
      >
        <span className="bg-brand-soft text-brand grid size-8 place-items-center rounded-lg">
          <MousePointer2 className="size-4" />
        </span>
        <span className="text-[0.7rem] leading-tight font-semibold">
          Pixel-perfect
          <span className="text-muted block font-medium">on every screen</span>
        </span>
      </div>

      <div
        className="animate-float border-border/70 absolute bottom-[-4%] left-[4%] hidden items-center gap-2.5 rounded-2xl border bg-white/95 px-3.5 py-2.5 shadow-[0_18px_40px_-22px_rgba(7,20,38,0.5)] backdrop-blur-sm md:flex"
        style={{ animationDelay: "-4.4s" }}
      >
        <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-emerald-600">
          <Rocket className="size-4" />
        </span>
        <span className="text-[0.7rem] leading-tight font-semibold">
          Built to scale
          <span className="text-muted block font-medium">
            from day one
          </span>
        </span>
      </div>
    </div>
  );
}

function ScreenContent() {
  return (
    <div className="absolute inset-0">
      {/* Abstract brand shapes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(36% 60% at 88% 22%, rgba(0,107,255,0.85) 0%, rgba(0,107,255,0) 62%), radial-gradient(30% 40% at 96% 78%, rgba(0,107,255,0.4) 0%, rgba(0,107,255,0) 65%)",
        }}
      />
      <div className="absolute top-[18%] right-[6%] aspect-square w-[26%] rounded-full bg-gradient-to-br from-[#4f9bff] to-[#0057d6] opacity-90 blur-[1px]" />
      <div className="absolute top-[46%] right-[20%] aspect-square w-[14%] rounded-full bg-white/10 ring-1 ring-white/15 ring-inset" />

      {/* Mini navbar */}
      <div className="relative flex items-center justify-between border-b border-white/8 px-[4%] py-[2.6%]">
        <Image
          src="/brand/logo-wordmark-compact-on-dark.png"
          alt=""
          width={1836}
          height={245}
          sizes="120px"
          className="h-auto w-[22%] min-w-[52px] object-contain"
        />
        <div className="hidden gap-[6%] sm:flex">
          {["Home", "Services", "Work", "Contact"].map((item) => (
            <span
              key={item}
              className="text-[0.4rem] font-medium text-white/55 lg:text-[0.5rem]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Screen hero */}
      <div className="relative px-[6%] pt-[6%]">
        <p className="text-[0.75rem] leading-[1.05] font-extrabold tracking-tight text-white sm:text-[1.1rem] lg:text-[1.45rem]">
          Build
          <br />
          Something
          <br />
          <span className="text-[#4f9bff]">Great</span>
        </p>
        <p className="mt-[4%] max-w-[52%] text-[0.38rem] leading-snug text-white/55 sm:text-[0.5rem] lg:text-[0.6rem]">
          Modern websites and web applications for ambitious businesses.
        </p>
        <span className="bg-brand mt-[6%] inline-flex items-center gap-1 rounded-full px-[4%] py-[1.8%] text-[0.4rem] font-semibold text-white sm:text-[0.5rem] lg:text-[0.6rem]">
          Get Started
          <ArrowRight className="size-[0.55em]" />
        </span>
      </div>
    </div>
  );
}

function PhoneContent() {
  return (
    <div className="absolute inset-0 flex flex-col px-[9%] pt-[16%]">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 40% at 50% 12%, rgba(0,107,255,0.4) 0%, rgba(0,107,255,0) 70%)",
        }}
      />
      <p className="relative text-[0.52rem] leading-[1.15] font-extrabold text-white sm:text-[0.68rem]">
        Ideas
        <br />
        <span className="text-[#4f9bff]">To Websites</span>
        <br />
        And Beyond
      </p>

      <div className="relative mt-[12%] grid gap-[6%]">
        <div className="h-[3px] w-[70%] rounded-full bg-white/12" />
        <div className="h-[3px] w-[52%] rounded-full bg-white/10" />
      </div>

      <div className="relative mt-auto mb-[12%] grid place-items-center gap-[10%]">
        <span className="bg-brand/18 text-brand grid size-[36%] min-h-8 min-w-8 place-items-center rounded-2xl ring-1 ring-white/10 ring-inset">
          <Rocket className="size-[55%] text-[#4f9bff]" />
        </span>
        <span className="bg-brand w-full rounded-full py-[7%] text-center text-[0.42rem] font-semibold text-white sm:text-[0.5rem]">
          Let&rsquo;s Build
        </span>
      </div>
    </div>
  );
}

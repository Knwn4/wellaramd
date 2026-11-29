import Reveal from "./Reveal";
import { Product } from "./Visuals";
import { COMPOUNDED_LABEL } from "@/lib/compliance";

export default function MedicalSupport() {
  return (
    <section
      id="labs"
      className="relative overflow-hidden py-14 lg:py-28"
      style={{ background: "linear-gradient(180deg, #FFFEF8 0%, #F6F4EA 100%)" }}
    >
      <div className="mx-auto max-w-[1440px] px-5 lg:px-8">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-8 items-center">
          {/* Copy */}
          <Reveal>
            <h2 className="display text-ink text-[2.6rem] sm:text-[3.4rem] lg:text-[4.2rem] leading-[1.02]">
              Care that stays
              <br />
              with you.
            </h2>

            <div className="mt-8 pt-6 border-t border-[var(--line)] max-w-md">
              <p className="eyebrow-s text-ink-2">Provider review, 100% online</p>
              <p className="muted text-[1rem] mt-4 leading-relaxed">
                A licensed provider reviews your intake and decides what is actually
                appropriate for you. After that, your care team stays reachable
                through your patient portal for questions, side effects and refills.
              </p>
              <a href="#treatments" className="btn btn-ink mt-8">
                Find your treatment
              </a>
            </div>
          </Reveal>

          {/* Figure + floating UI */}
          <Reveal delay={120}>
            <div className="relative flex flex-col items-center gap-4 lg:min-h-[660px] lg:flex-row lg:items-end lg:justify-center lg:gap-0">
              <img
                src="/lifestyle/figure.webp"
                alt="A woman in a cream sweater holding a phone"
                width={884}
                height={1200}
                loading="lazy"
                decoding="async"
                className="relative z-10 h-[320px] sm:h-[420px] lg:h-[640px] w-auto object-contain"
              />

              {/* Plan card — top right on desktop, stacked on mobile */}
              <div className="relative w-full max-w-[340px] lg:absolute lg:z-20 lg:right-4 lg:top-10 lg:w-[210px] rounded-2xl border border-[var(--line)] bg-white/70 backdrop-blur-md shadow-[0_24px_48px_-28px_rgba(34,34,34,0.35)] p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.6rem] uppercase tracking-wider text-ink-2 border border-[var(--line)] rounded px-1.5 py-0.5">
                    Your plan
                  </span>
                </div>
                <p className="display text-ink text-[1.5rem] mt-3 leading-tight">
                  Metabolic Health
                </p>
                {/* Process status only: no progress chart or timeline (outcome claims) */}
                <div className="mt-3 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="muted text-[0.72rem]">Provider review</span>
                    <span className="font-mono text-[0.66rem] text-ink-2">Complete</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="muted text-[0.72rem]">Care team</span>
                    <span className="font-mono text-[0.66rem] text-ink-2">Messaging open</span>
                  </div>
                </div>
              </div>

              {/* Physician message — bottom left on desktop, stacked on mobile */}
              <div className="relative w-full max-w-[340px] lg:absolute lg:z-20 lg:left-0 lg:bottom-24 lg:w-[290px] rounded-2xl border border-[var(--line)] bg-white/75 backdrop-blur-md shadow-[0_24px_48px_-28px_rgba(34,34,34,0.35)] p-4">
                <div className="flex items-center gap-2.5">
                  <img
                    src="/lifestyle/physician-avatar.webp"
                    alt="A clinician in a white coat"
                    width={32}
                    height={32}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="font-mono text-[0.62rem] uppercase tracking-wider text-ink-2">
                    Inbox · Your care team
                  </span>
                </div>
                <p className="text-ink-2 text-[0.86rem] mt-3 leading-relaxed">
                  Thanks for the update. Message me anytime before your next
                  check-in if anything changes.
                </p>
              </div>

              {/* Prescription status — bottom right on desktop, stacked on mobile */}
              <div className="relative w-full max-w-[340px] lg:absolute lg:z-20 lg:right-0 lg:bottom-6 lg:w-[250px] rounded-2xl border border-[var(--line)] bg-ink text-ivory shadow-[0_28px_56px_-30px_rgba(34,34,34,0.6)] p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 flex items-center justify-center shrink-0">
                    <Product name="vial" float={false} className="h-full w-full object-contain" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-ivory text-[1.02rem] font-medium">NAD+ Injectable</p>
                    <p className="font-mono text-[0.6rem] uppercase tracking-wider text-ivory/55 mt-1">
                      3 month plan
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="text-ivory/60 text-[0.74rem]">Order status</span>
                  <span className="text-ivory text-[0.74rem]">In transit</span>
                </div>
                <p className="font-mono text-[0.58rem] uppercase tracking-wider text-ivory/40 mt-2">
                  {COMPOUNDED_LABEL} · Prescribed by a licensed provider
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

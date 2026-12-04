"use client";

type ContactPopupProps = {
  onClose: () => void;
};

export default function ContactPopup({
  onClose,
}: ContactPopupProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="
          relative
          w-full
          max-w-lg
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-zinc-950
          p-8
          text-white
          shadow-[0_25px_80px_rgba(0,0,0,0.6)]
          animate-in
          fade-in
          zoom-in-95
          duration-200
        "
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle top glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />

        {/* Close */}
        <button
          onClick={onClose}
          className="
            absolute
            right-5
            top-5
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            text-zinc-500
            transition
            duration-200
            hover:border-white/20
            hover:bg-white/5
            hover:text-white
          "
          aria-label="Close"
        >
          ✕
        </button>

        {/* Content */}
        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-zinc-500">
            Vietnam Top Team
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight">
            Start Training<span className="text-zinc-600">.</span>
          </h2>

          <p className="mt-4 max-w-md leading-relaxed text-zinc-400">
            Ready to train? Get in touch with us and start your journey.
          </p>

          {/* Contact options */}
          <div className="mt-8 space-y-3">
            <a
              href="mailto:hello@example.com"
              className="
                group
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-white/10
                bg-white/[0.02]
                p-4
                transition
                duration-200
                hover:border-white/20
                hover:bg-white/[0.05]
              "
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                  Email
                </span>

                <p className="mt-1 font-medium text-zinc-200">
                  hello@example.com
                </p>
              </div>

              <span className="text-zinc-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                →
              </span>
            </a>

            <a
              href="tel:+84123456789"
              className="
                group
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-white/10
                bg-white/[0.02]
                p-4
                transition
                duration-200
                hover:border-white/20
                hover:bg-white/[0.05]
              "
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-600">
                  Phone
                </span>

                <p className="mt-1 font-medium text-zinc-200">
                  +84 123 456 789
                </p>
              </div>

              <span className="text-zinc-600 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white">
                →
              </span>
            </a>
          </div>

          {/* Bottom detail */}
          <div className="mt-6 border-t border-white/5 pt-5">
            <p className="text-center text-xs text-zinc-600">
              Train hard. Stay disciplined. Keep moving.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
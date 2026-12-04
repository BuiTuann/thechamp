
"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import {
  ArrowRight,
  CheckCircle2,
  User,
  Phone,
  Mail,
  MessageSquare,
  Trophy,
  ChevronRight,
} from "lucide-react"

// Google Forms configuration
const GOOGLE_FORM_ID =
  "1FAIpQLSdvi52HYoZbecE10u1A36mvpWwwgquXsw9ha6DyzzOFY1YF9Q"

const ENTRIES = {
  name: "entry.1488002105",
  phone: "entry.2037101787",
  email: "entry.72513317",
  class: "entry.1260222973",
  time: "entry.310848442",
  message: "entry.537175088",
}

const SCHEDULE_URL = "/schedule"

export default function SignupPage() {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const form = new FormData(e.currentTarget)
    const data = new FormData()

    data.append(ENTRIES.name, String(form.get("name") ?? ""))
    data.append(ENTRIES.phone, String(form.get("phone") ?? ""))
    data.append(ENTRIES.email, String(form.get("email") ?? ""))
    data.append(ENTRIES.class, String(form.get("class") ?? ""))
    data.append(ENTRIES.time, String(form.get("time") ?? ""))
    data.append(ENTRIES.message, String(form.get("message") ?? ""))

    try {
      await fetch(
        `https://docs.google.com/forms/d/e/${GOOGLE_FORM_ID}/formResponse`,
        {
          method: "POST",
          body: data,
          mode: "no-cors",
        }
      )

      setSubmitted(true)
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    "w-full bg-white/5 border border-white/15 rounded-none p-4 text-sm text-white outline-none focus:border-white/70 placeholder:text-zinc-500 transition-colors"

  const labelClass =
    "text-[11px] font-bold uppercase tracking-widest text-zinc-400"

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden selection:bg-white selection:text-black">

      {/* Cinematic Background */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/vtt3.jpg"
          alt="Vietnam Top Team MMA training"
          fill
          priority
          className="object-cover opacity-40"
        />

        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">

        {/* Header */}
        <header className="w-full border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

            <a href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <Trophy className="w-5 h-5" />
              </div>

              <div>
                <p className="font-black tracking-widest uppercase text-sm">
                  Vietnam Top Team
                </p>
                <p className="text-[9px] text-zinc-500 tracking-[0.25em] uppercase">
                  MMA • BJJ • Muay Thai
                </p>
              </div>
            </a>

            <a
              href="/"
              className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 hover:text-white transition-colors"
            >
              Back to home <ChevronRight className="inline w-3 h-3" />
            </a>
          </div>
        </header>

        {/* Main Layout */}
        <div className="flex-1 flex items-center">
          <div className="max-w-7xl w-full mx-auto px-6 py-12 md:py-20">

            <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

              {/* Left: Hero Content */}
              <section className="space-y-8 text-center lg:text-left">

                <div className="inline-flex items-center gap-3 border border-white/20 px-4 py-2">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-300">
                    Registration is open
                  </span>
                </div>

                <div className="space-y-5">
                  <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.88]">
                    JOIN THE
                    <br />
                    <span className="text-zinc-500 italic">
                      TEAM.
                    </span>
                  </h1>

                  <p className="text-zinc-400 text-sm md:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed">
                    Your journey starts here. Whether you're stepping
                    onto the mats for the first time or preparing to
                    compete, there's a place for you at Vietnam Top Team.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

                  <a
                    href="#registration"
                    className="bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest text-xs h-14 px-8 flex items-center justify-center gap-3 transition-colors md:skew-x-[-12deg]"
                  >
                    <span className="md:skew-x-[12deg] flex items-center gap-3">
                      Start registration
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </a>

                  <a
                    href={SCHEDULE_URL}
                    className="border border-white/40 text-white hover:bg-white hover:text-black font-bold uppercase tracking-widest text-xs h-14 px-8 flex items-center justify-center transition-colors"
                  >
                    View schedule
                  </a>

                </div>

                {/* Stats */}
                <div className="pt-8 border-t border-white/20 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">

                  <div>
                    <p className="text-2xl md:text-3xl font-black">
                      500+
                    </p>
                    <p className="text-[9px] md:text-[10px] text-zinc-500 uppercase tracking-widest mt-2 font-bold">
                      Members
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl md:text-3xl font-black">
                      10+
                    </p>
                    <p className="text-[9px] md:text-[10px] text-zinc-500 uppercase tracking-widest mt-2 font-bold">
                      Coaches
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl md:text-3xl font-black">
                      24/7
                    </p>
                    <p className="text-[9px] md:text-[10px] text-zinc-500 uppercase tracking-widest mt-2 font-bold">
                      Access
                    </p>
                  </div>

                </div>
              </section>

              {/* Right: Registration Form */}
              <section
                id="registration"
                className="bg-black/75 backdrop-blur-xl border border-white/15 p-6 md:p-9 shadow-2xl"
              >

                {submitted ? (

                  <div className="min-h-[500px] flex flex-col items-center justify-center text-center space-y-6">

                    <div className="w-20 h-20 border border-white/30 flex items-center justify-center">
                      <CheckCircle2 className="w-9 h-9 text-white" />
                    </div>

                    <div className="space-y-3">
                      <p className="text-xs font-bold tracking-[0.3em] uppercase text-zinc-500">
                        Registration received
                      </p>

                      <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                        You're on
                        <br />
                        the team.
                      </h2>

                      <p className="text-sm text-zinc-400 max-w-xs leading-relaxed">
                        Thank you for registering. Our team will
                        contact you shortly.
                        <br />
                        Cảm ơn bạn đã đăng ký!
                      </p>
                    </div>

                    <a
                      href="/"
                      className="text-xs uppercase font-bold tracking-widest border-b border-white/40 pb-1 hover:border-white transition-colors"
                    >
                      Back to home
                    </a>

                  </div>

                ) : (

                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Form Heading */}
                    <div className="space-y-3 pb-5 border-b border-white/10">
                      <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-500">
                        Vietnam Top Team / Registration
                      </p>

                      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight">
                        Start your journey.
                      </h2>

                      <p className="text-xs text-zinc-500">
                        Fill in your details and we'll get in touch.
                        <br />
                        Đăng ký tập thử miễn phí.
                      </p>
                    </div>

                    {/* Name */}
                    <div className="space-y-2">
                      <label className={labelClass}>
                        Full name / Họ và tên
                      </label>

                      <div className="flex items-center border border-white/15 bg-white/5 focus-within:border-white/70 transition-colors">
                        <User className="w-4 h-4 text-zinc-500 ml-4 shrink-0" />

                        <input
                          name="name"
                          required
                          placeholder="Your full name"
                          className="w-full bg-transparent p-4 text-sm text-white outline-none placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label className={labelClass}>
                        Phone number / Số điện thoại
                      </label>

                      <div className="flex items-center border border-white/15 bg-white/5 focus-within:border-white/70 transition-colors">
                        <Phone className="w-4 h-4 text-zinc-500 ml-4 shrink-0" />

                        <input
                          name="phone"
                          type="tel"
                          required
                          placeholder="+84..."
                          className="w-full bg-transparent p-4 text-sm text-white outline-none placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className={labelClass}>
                        Email address / Email
                      </label>

                      <div className="flex items-center border border-white/15 bg-white/5 focus-within:border-white/70 transition-colors">
                        <Mail className="w-4 h-4 text-zinc-500 ml-4 shrink-0" />

                        <input
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="w-full bg-transparent p-4 text-sm text-white outline-none placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    {/* Class */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <label className={labelClass}>
                          Class / Lớp tập
                        </label>

                        <a
                          href={SCHEDULE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-white hover:text-zinc-400 uppercase tracking-widest font-bold transition-colors"
                        >
                          See schedule →
                        </a>
                      </div>

                      <input
                        name="class"
                        type="text"
                        required
                        placeholder="Enter your preferred class"
                        className={inputClass}
                      />
                    </div>

                    {/* Preferred Time */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <label className={labelClass}>
                          Preferred time / Giờ tập
                        </label>

                        <a
                          href={SCHEDULE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] text-white hover:text-zinc-400 uppercase tracking-widest font-bold transition-colors"
                        >
                          See schedule →
                        </a>
                      </div>

                      <input
                        name="time"
                        type="text"
                        required
                        placeholder="e.g. 6:00 PM / Ví dụ: 18:00"
                        className={inputClass}
                      />
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className={labelClass}>
                        Additional message / Lời nhắn
                      </label>

                      <div className="flex items-start border border-white/15 bg-white/5 focus-within:border-white/70 transition-colors">
                        <MessageSquare className="w-4 h-4 text-zinc-500 ml-4 mt-5 shrink-0" />

                        <textarea
                          name="message"
                          rows={3}
                          placeholder="Tell us more..."
                          className="w-full bg-transparent p-4 text-sm text-white outline-none resize-none placeholder:text-zinc-500"
                        />
                      </div>
                    </div>

                    {/* Error */}
                    {error && (
                      <p className="text-red-400 text-xs">{error}</p>
                    )}

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-200 disabled:opacity-50 text-black py-5 font-black uppercase tracking-widest text-xs transition-colors md:skew-x-[-5deg]"
                    >
                      <span className="flex items-center gap-3">
                        {loading ? "Submitting..." : "Submit registration"}
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>

                    <p className="text-[9px] text-zinc-600 text-center uppercase tracking-wider leading-relaxed">
                      By submitting, you agree to be contacted
                      regarding your registration.
                    </p>

                  </form>
                )}
              </section>

            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between gap-3 text-[9px] text-zinc-600 uppercase tracking-[0.2em]">
            <span>Vietnam Top Team</span>
            <span>MMA • Brazilian Jiu-Jitsu • Muay Thai</span>
          </div>
        </footer>

      </div>
    </main>
  )
}

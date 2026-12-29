"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "919886273325";

const PROFILES = ["College Fresher / Student", "Working Professional", "Repeater / Attempted Earlier"];
const ATTEMPTS = ["UPSC Prelims 2027", "UPSC Prelims 2028", "State PCS / Foundation"];
const MODES = ["Online Zoom/Google Meet", "In-Person Bengaluru", "Phone Call"];
const PRIORITIES = [
  "Keeping daily targets without postponing",
  "Preventing burnout & study guilt",
  "Building exam-day confidence",
  "Balancing college/work with Prelims tests",
];

const field =
  "w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[15px] text-[#071326] placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40";
const label = "mb-1.5 block text-sm font-semibold text-[#071326]";
const goldBtn =
  "inline-flex w-full items-center justify-center rounded-full bg-[#D4AF37] px-6 py-3.5 text-[15px] font-bold text-[#071326] transition-colors hover:bg-[#E5C158] disabled:opacity-60 sm:w-auto";

export default function PrelimsSessionForm() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const [booked, setBooked] = useState(null);

  function waLink(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const f = e.target;
    const data = {
      name: f.name.value.trim(),
      whatsapp: f.whatsapp.value.trim(),
      profile: f.profile.value,
      attempt: f.attempt.value,
      mode: f.mode.value,
      priority: f.priority.value,
      website: f.website.value, // honeypot
    };

    if (!data.name) {
      setError("Please enter your full name.");
      return;
    }
    if (data.whatsapp.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid WhatsApp number.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/leads/prelims-mastery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error("failed");
      setBooked(data);
      setStatus("success");
    } catch {
      setBooked(data);
      setStatus("error");
    }
  }

  if (status === "success" && booked) {
    const msg = `Hi, I have requested my one-time 1-on-1 session for the Prelims Mastery Program. Name: ${booked.name}. Mode: ${booked.mode || "to be confirmed"}. WhatsApp: ${booked.whatsapp}. Please confirm my slot.`;
    return (
      <div className="rounded-2xl border border-[#D4AF37]/60 bg-white p-6 shadow-sm sm:p-8" role="status">
        <h3 className="font-display text-2xl font-semibold text-[#071326]">
          Thank you, {booked.name.split(" ")[0]}. Your request is in.
        </h3>
        <dl className="mt-5 grid gap-3 text-[15px] text-slate-700">
          <div><dt className="text-sm text-slate-600">Name</dt><dd className="font-semibold text-[#071326]">{booked.name}</dd></div>
          <div><dt className="text-sm text-slate-600">Session mode</dt><dd className="font-semibold text-[#071326]">{booked.mode || "To be confirmed"}</dd></div>
          <div><dt className="text-sm text-slate-600">WhatsApp number</dt><dd className="font-semibold text-[#071326]">{booked.whatsapp}</dd></div>
        </dl>
        <p className="mt-5 text-[15px] text-slate-700">
          Tap below to confirm your slot with the team on WhatsApp.
        </p>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className={`${goldBtn} mt-4`}>
          Confirm my slot on WhatsApp
        </a>
      </div>
    );
  }

  if (status === "error" && booked) {
    const msg = `Hi, I would like to book the one-time 1-on-1 session for the Prelims Mastery Program. Name: ${booked.name}. Mode: ${booked.mode || "to be confirmed"}. WhatsApp: ${booked.whatsapp}.`;
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" role="alert">
        <h3 className="font-display text-xl font-semibold text-[#071326]">We could not submit your request.</h3>
        <p className="mt-3 text-[15px] text-slate-700">
          Please tap the button below and send us a message on WhatsApp instead. We will confirm your session there.
        </p>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className={`${goldBtn} mt-4`}>
          Book on WhatsApp
        </a>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 block text-sm font-semibold text-[#8A6A12] underline">
          Try the form again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      {/* honeypot, hidden from real users */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />

      <p className="mb-5 text-[14px] leading-relaxed text-slate-600">
        Tell us where you stand. Freshers and repeaters are both welcome, and your coach will use this to
        shape your daily target UPSC prelims study plan in the 1-on-1 session.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="ps-name" className={label}>Full Name *</label>
          <input id="ps-name" name="name" type="text" required autoComplete="name" className={field} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="ps-whatsapp" className={label}>WhatsApp Number *</label>
          <input id="ps-whatsapp" name="whatsapp" type="tel" required autoComplete="tel" inputMode="tel" className={field} placeholder="+91 98765 43210" />
        </div>
        <div>
          <label htmlFor="ps-profile" className={label}>Aspirant Profile</label>
          <select id="ps-profile" name="profile" defaultValue="" className={field}>
            <option value="">Select your profile</option>
            {PROFILES.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ps-attempt" className={label}>Target Attempt</label>
          <select id="ps-attempt" name="attempt" defaultValue="" className={field}>
            <option value="">Select your target</option>
            {ATTEMPTS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ps-mode" className={label}>Session Mode</label>
          <select id="ps-mode" name="mode" defaultValue="" className={field}>
            <option value="">Select a mode</option>
            {MODES.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ps-priority" className={label}>Biggest Priority Right Now</label>
          <select id="ps-priority" name="priority" defaultValue="" className={field}>
            <option value="">Select your priority</option>
            {PRIORITIES.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>

      {error && <p className="mt-4 text-sm font-semibold text-red-700" role="alert">{error}</p>}

      <button type="submit" disabled={status === "loading"} className={`${goldBtn} mt-6`}>
        {status === "loading" ? "Sending..." : "Book My One-Time 1-on-1 Session"}
      </button>
    </form>
  );
}

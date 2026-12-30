import { useMemo, useState, type FormEvent } from "react";
import { CalendarDays, Check, Clock, Info, Minus, Plus, Users } from "lucide-react";
import { openingHours, timeSlots } from "./content";
import Reveal from "./Reveal";
import { cn } from "./cn";

interface FormState {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  requests: string;
}

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "",
  guests: 2,
  requests: "",
};

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function Reservation() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState("");

  const minDate = useMemo(() => todayISO(), []);

  const set = (key: keyof FormState, value: string | number) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address.";
    if (form.phone.trim().replace(/[^\d+]/g, "").length < 7)
      next.phone = "Please enter a valid phone number.";
    if (!form.date) next.date = "Please choose a date.";
    else if (form.date < minDate) next.date = "Date cannot be in the past.";
    if (!form.time) next.time = "Please choose a time.";
    if (form.guests < 1 || form.guests > 12)
      next.guests = "Parties of 1–12. For larger groups, contact us directly.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setReference(`NOC-${Math.random().toString(36).slice(2, 8).toUpperCase()}`);
    setSubmitted(true);
  };

  const reset = () => {
    setForm(initial);
    setErrors({});
    setSubmitted(false);
    setReference("");
  };

  const fieldError = (key: keyof FormState) =>
    errors[key] ? (
      <p className="mt-2 text-[13px] text-[#b3261e]" role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section id="reservations" className="bg-bone">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36 xl:px-16">
        <Reveal>
          <div className="border-b border-ink/12 pb-8">
            <p className="font-mono text-[11px] tracking-[0.3em] text-ember uppercase">
              06 — Reservations
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] font-light tracking-tight sm:text-5xl lg:text-6xl">
              Reserve your evening <span className="italic text-ember">by the fire.</span>
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Info column */}
          <div className="lg:col-span-4">
            <Reveal>
              <div className="border border-ink/15 bg-parchment p-7 sm:p-8">
                <h3 className="font-display text-2xl font-light">Good to know</h3>
                <ul className="mt-6 space-y-5 text-sm leading-relaxed text-ink/70">
                  <li className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                    <span>
                      Two seatings nightly. Please arrive within 15 minutes of
                      your reservation time.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                    <span>
                      Parties up to 12 online. For larger groups or the chef’s
                      counter, contact us directly.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                    <span>
                      Reservations open 60 days ahead. Closed Sunday &amp; Monday.
                    </span>
                  </li>
                </ul>

                <div className="mt-8 border-t border-ink/12 pt-6">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-stone uppercase">
                    Opening hours
                  </p>
                  <ul className="mt-3 space-y-2">
                    {openingHours.map((h) => (
                      <li key={h.days} className="flex items-baseline justify-between gap-4 text-sm">
                        <span className="text-ink/70">{h.days}</span>
                        <span className="leader" aria-hidden="true" />
                        <span className="font-medium tabular-nums">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-6 flex gap-3 border border-ember/40 bg-ember/8 p-5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
                <p className="text-[13px] leading-relaxed text-ink/75">
                  <strong className="font-semibold">Demo notice:</strong> this is
                  a demonstration website. Submitting the form does not create a
                  real reservation and no data is sent anywhere.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <div className="lg:col-span-8">
            <Reveal delay={80}>
              {submitted ? (
                <div className="border border-ink/15 bg-parchment p-8 sm:p-12">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-ember text-bone">
                    <Check className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl font-light tracking-tight sm:text-4xl">
                    Thank you, {form.name.split(" ")[0]}.
                  </h3>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-ink/70">
                    This is a <strong>demo submission</strong> — no real booking
                    has been made and no confirmation email will be sent. In a
                    live version, we would confirm by email within the hour.
                  </p>
                  <dl className="mt-8 grid gap-4 border-t border-ink/12 pt-8 sm:grid-cols-2">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-stone uppercase">Reference</dt>
                      <dd className="mt-1 font-mono text-sm font-medium">{reference}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-stone uppercase">Date &amp; time</dt>
                      <dd className="mt-1 text-sm font-medium">
                        {form.date} · {form.time}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-stone uppercase">Guests</dt>
                      <dd className="mt-1 text-sm font-medium">{form.guests}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.2em] text-stone uppercase">Email</dt>
                      <dd className="mt-1 text-sm font-medium break-all">{form.email}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-10 border border-ink px-6 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-colors hover:bg-ink hover:text-bone"
                  >
                    Make another demo request
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  noValidate
                  className="border border-ink/15 bg-parchment p-7 sm:p-10"
                  aria-label="Reservation request form"
                >
                  <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Full name *
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Anna Lindqvist"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={cn("field", errors.name && "field-error")}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "err-name" : undefined}
                      />
                      {errors.name && <p id="err-name" className="mt-2 text-[13px] text-[#b3261e]" role="alert">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="res-email" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Email *
                      </label>
                      <input
                        id="res-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value)}
                        className={cn("field", errors.email && "field-error")}
                        aria-invalid={!!errors.email}
                      />
                      {fieldError("email")}
                    </div>
                    <div>
                      <label htmlFor="res-phone" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Phone *
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+45 12 34 56 78"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={cn("field", errors.phone && "field-error")}
                        aria-invalid={!!errors.phone}
                      />
                      {fieldError("phone")}
                    </div>
                    <div>
                      <label htmlFor="res-date" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Date *
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        min={minDate}
                        value={form.date}
                        onChange={(e) => set("date", e.target.value)}
                        className={cn("field", errors.date && "field-error")}
                        aria-invalid={!!errors.date}
                      />
                      {fieldError("date")}
                    </div>
                    <div>
                      <label htmlFor="res-time" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Preferred time *
                      </label>
                      <select
                        id="res-time"
                        value={form.time}
                        onChange={(e) => set("time", e.target.value)}
                        className={cn("field pr-8", errors.time && "field-error")}
                        aria-invalid={!!errors.time}
                      >
                        <option value="">Select a time</option>
                        {timeSlots.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {fieldError("time")}
                    </div>
                    <div>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase" id="guests-label">
                        Guests *
                      </span>
                      <div className="mt-2 flex items-center gap-4" role="group" aria-labelledby="guests-label">
                        <button
                          type="button"
                          onClick={() => set("guests", Math.max(1, form.guests - 1))}
                          disabled={form.guests <= 1}
                          aria-label="One fewer guest"
                          className="flex h-11 w-11 items-center justify-center border border-ink/25 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-10 text-center font-display text-2xl tabular-nums" aria-live="polite">
                          {form.guests}
                        </span>
                        <button
                          type="button"
                          onClick={() => set("guests", Math.min(12, form.guests + 1))}
                          disabled={form.guests >= 12}
                          aria-label="One more guest"
                          className="flex h-11 w-11 items-center justify-center border border-ink/25 transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-35"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-stone uppercase">
                          Max 12 online
                        </span>
                      </div>
                      {fieldError("guests")}
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="res-requests" className="font-mono text-[11px] tracking-[0.18em] text-ink/70 uppercase">
                        Additional requests
                      </label>
                      <textarea
                        id="res-requests"
                        rows={3}
                        placeholder="Allergies, occasions, seating preferences…"
                        value={form.requests}
                        onChange={(e) => set("requests", e.target.value)}
                        className="field resize-none"
                      />
                    </div>
                  </div>

                  <div className="mt-9 flex flex-col gap-4 border-t border-ink/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-sm text-[13px] leading-relaxed text-ink/60">
                      By submitting you agree to be contacted about this demo
                      request. No data leaves your browser.
                    </p>
                    <button
                      type="submit"
                      className="shrink-0 bg-ember px-8 py-4 text-[13px] font-semibold tracking-[0.12em] text-bone uppercase transition-colors duration-300 hover:bg-ember-deep"
                    >
                      Request table
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

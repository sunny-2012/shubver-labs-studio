import { useId, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Send } from "lucide-react";

import {
  DISCOVERY_DETAIL_MAX,
  DISCOVERY_MESSAGE_MAX,
  validateDiscoveryDetails,
} from "@/lib/discovery-validation";
import { supabasePublic } from "@/integrations/supabase/public-client";


type StepKind = "options" | "textarea" | "details";

interface Step {
  id: string;
  question: string;
  hint?: string;
  kind: StepKind;
  options?: string[];
  optional?: boolean;
}

const STEPS: Step[] = [
  {
    id: "businessType",
    question: "What type of business do you have?",
    kind: "options",
    options: [
      "Restaurant",
      "Cafe",
      "Gym",
      "Clinic",
      "Construction",
      "Real Estate",
      "Retail",
      "Education",
      "Startup",
      "Other",
    ],
  },
  {
    id: "hasWebsite",
    question: "Do you currently have a website?",
    kind: "options",
    options: ["Yes", "No"],
  },
  {
    id: "goal",
    question: "What is your primary goal?",
    kind: "options",
    options: [
      "Get More Customers",
      "Improve Brand Image",
      "Generate Leads",
      "Showcase Services",
      "Sell Online",
      "Other",
    ],
  },
  {
    id: "timeline",
    question: "When would you like to launch your website?",
    kind: "options",
    options: [
      "As Soon As Possible",
      "Within 7 Days",
      "Within 2 Weeks",
      "Within 3–4 Weeks",
      "Just Exploring",
    ],
  },
  {
    id: "story",
    question: "Tell us about your business.",
    hint: "The more we understand, the better we can advise.",
    kind: "textarea",
  },
  {
    id: "budget",
    question: "Do you have a budget in mind?",
    hint: "Optional — it simply helps us recommend the right scope.",
    kind: "options",
    optional: true,
    options: [
      "Under ₹15,000",
      "₹15,000–₹30,000",
      "₹30,000–₹60,000",
      "₹60,000+",
      "I'd Like Your Recommendation",
    ],
  },
  {
    id: "source",
    question: "How did you hear about ShubVer Labs?",
    kind: "options",
    options: [
      "Google Search",
      "Instagram",
      "LinkedIn",
      "Friend or Referral",
      "WhatsApp",
      "Other",
    ],
  },
  {
    id: "details",
    question: "Your details",
    hint: "We'll reply personally, usually within one business day.",
    kind: "details",
  },
];

const DETAIL_FIELDS = [
  { id: "fullName", label: "Full Name", type: "text", autoComplete: "name", required: true },
  { id: "businessName", label: "Business Name", type: "text", autoComplete: "organization", required: true },
  { id: "email", label: "Email Address", type: "email", autoComplete: "email", required: true },
  { id: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", required: true },
  { id: "whatsapp", label: "WhatsApp (Optional)", type: "tel", autoComplete: "tel", required: false },
] as const;

export function DiscoveryForm() {
  const uid = useId();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [details, setDetails] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const current = STEPS[step];
  const progress = ((step + (submitted ? 1 : 0)) / STEPS.length) * 100;

  const setAnswer = (value: string) => {
    setAnswers((a) => ({ ...a, [current.id]: value }));
    setError(null);
  };

  const validationError = (): string | null => {
    if (current.kind === "details") return validateDiscoveryDetails(details);
    const answer = (answers[current.id] ?? "").trim();
    if (current.kind === "textarea") {
      if (!answer) return "Please tell us a little about your business.";
      if (answer.length > DISCOVERY_MESSAGE_MAX) return "Please shorten your message.";
      return null;
    }
    if (!answer && current.optional) return null;
    return current.options?.includes(answer) ? null : "Please choose an option to continue.";
  };

  const submit = async () => {
    setSubmitting(true);
    const payload = {
      business_type: answers.businessType ?? null,
      has_website: answers.hasWebsite ?? null,
      primary_goal: answers.goal ?? null,
      timeline: answers.timeline ?? null,
      message: answers.story?.trim() ?? null,
      budget: answers.budget ?? null,
      referral_source: answers.source ?? null,
      full_name: details.fullName?.trim() ?? null,
      business_name: details.businessName?.trim() ?? null,
      email: details.email?.trim() ?? null,
      phone: details.phone?.trim() ?? null,
      whatsapp: details.whatsapp?.trim() || null,
    };
    try {
      const { error: insertError } = await supabasePublic
        .from("business_discovery")
        .insert([payload]);
      if (insertError) {
        setError("We couldn't send your details just now. Please try again in a moment.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("We couldn't send your details just now. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  };

  const next = () => {
    if (submitting) return;
    const issue = validationError();
    if (issue) {
      setError(issue);
      return;
    }
    setError(null);
    if (step === STEPS.length - 1) {
      void submit();
      return;
    }
    setStep((s) => s + 1);
  };



  if (submitted) {
    return (
      <div className="glass-card mx-auto max-w-2xl rounded-3xl p-10 text-center md:p-14">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary">
          <Check size={24} strokeWidth={1.6} aria-hidden />
        </span>
        <h3 className="mt-6 text-3xl tracking-tight">Thank you, {details.fullName || "there"}.</h3>
        <p className="mt-4 text-sm leading-relaxed text-foreground/65 md:text-base">
          We've received everything we need to start understanding your business.
          You'll hear from us personally with initial thoughts and next steps —
          not a generic quotation.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setStep(0);
            setAnswers({});
            setDetails({});
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-6 py-3 text-sm text-foreground/75 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          Start another conversation
        </button>
      </div>
    );
  }

  return (
    <form
      className="glass-card mx-auto max-w-3xl rounded-3xl p-6 md:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        next();
      }}
      noValidate
    >
      {/* progress */}
      <div className="flex items-center gap-4">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary/80">
          Step {step + 1} / {STEPS.length}
        </span>
        <div
          className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/[0.08]"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-label="Discovery progress"
        >
          <span
            className="block h-full rounded-full bg-primary transition-[width] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ width: `${Math.max(progress, 6)}%` }}
          />
        </div>
      </div>

      <div key={current.id} className="step-enter mt-8">
        <fieldset className="border-0 p-0">
          <legend className="text-2xl leading-snug tracking-tight md:text-3xl">
            {current.question}
          </legend>
          {current.hint && (
            <p className="mt-3 text-sm text-foreground/55">{current.hint}</p>
          )}

          {current.kind === "options" && (
            <div className="mt-7 flex flex-wrap gap-2.5" role="radiogroup" aria-label={current.question}>
              {current.options!.map((opt) => {
                const selected = answers[current.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setAnswer(opt)}
                    className={`rounded-full border px-5 py-2.5 text-sm transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                      selected
                        ? "border-primary/55 bg-primary/15 text-primary shadow-[0_0_34px_-14px_var(--color-primary)]"
                        : "border-white/10 bg-white/[0.03] text-foreground/70 hover:-translate-y-0.5 hover:border-primary/30 hover:text-foreground"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {current.kind === "textarea" && (
            <div className="mt-7">
              <label htmlFor={`${uid}-story`} className="sr-only">
                Tell us about your business
              </label>
              <textarea
                id={`${uid}-story`}
                rows={7}
                maxLength={DISCOVERY_MESSAGE_MAX}
                value={answers.story ?? ""}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Tell us about your business, your customers, your goals, and anything you'd like us to know."
                className="w-full resize-y rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm leading-relaxed text-foreground placeholder:text-foreground/35 transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 md:text-base"
              />
            </div>
          )}

          {current.kind === "details" && (
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {DETAIL_FIELDS.map((f) => (
                <div
                  key={f.id}
                  className={f.id === "whatsapp" ? "sm:col-span-2" : undefined}
                >
                  <label
                    htmlFor={`${uid}-${f.id}`}
                    className="mb-2 block text-xs uppercase tracking-[0.16em] text-foreground/50"
                  >
                    {f.label}
                  </label>
                  <input
                    id={`${uid}-${f.id}`}
                    type={f.type}
                    required={f.required}
                    autoComplete={f.autoComplete}
                    maxLength={DISCOVERY_DETAIL_MAX}
                    value={details[f.id] ?? ""}
                    onChange={(e) => {
                      setDetails((d) => ({ ...d, [f.id]: e.target.value }));
                      setError(null);
                    }}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground placeholder:text-foreground/35 transition-colors duration-300 focus:border-primary/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  />
                </div>
              ))}
            </div>
          )}
        </fieldset>

        <p aria-live="polite" className="mt-4 min-h-5 text-sm text-primary/90">
          {error}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-foreground/70 transition-all duration-300 hover:border-white/25 hover:text-foreground disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden /> Back
        </button>

        <button
          type="submit"
          disabled={submitting}
          aria-busy={submitting}
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-14px_var(--color-primary)] disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          {step === STEPS.length - 1 ? (
            <>
              {submitting ? "Sending…" : "Let's Discuss Your Business"}
              {submitting ? (
                <Loader2 size={15} strokeWidth={1.8} aria-hidden className="animate-spin" />
              ) : (
                <Send size={15} strokeWidth={1.8} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
              )}
            </>
          ) : (

            <>
              Continue
              <ArrowRight size={15} strokeWidth={1.8} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

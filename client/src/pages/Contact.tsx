import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useSearch } from "wouter";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { ArrowUpRight, Mail } from "lucide-react";
import { getRouteMeta } from "@/content/routes";
import { SITE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { Annotation, Breadcrumbs } from "@/components/kit";
import { RevealText } from "@/components/motion/Reveal";

/* ---------------------------------------------------------------------------
   Enquiry options. `key` is used in ?service= deep links from other pages.
--------------------------------------------------------------------------- */
const OPTIONS = [
  ...SERVICES.map((s) => ({ key: s.enquiryKey, label: s.shortName, request: s.slug === "cybersecurity" ? "Security Consultation" : s.slug === "it-consulting" ? "Consultation Request" : "Project Enquiry" })),
  { key: "products", label: "Products (LeakGuard / Coreflow)", request: "Product Interest" },
  { key: "general", label: "Something else", request: "General Inquiry" },
] as const;

type OptionKey = (typeof OPTIONS)[number]["key"];

/** Legacy ?division= values from the previous site still pre-select correctly. */
function resolveInitial(search: string): OptionKey {
  const p = new URLSearchParams(search);
  const s = p.get("service");
  if (s && OPTIONS.some((o) => o.key === s)) return s as OptionKey;
  const d = p.get("division");
  if (d === "Cybersecurity") return "cybersecurity";
  if (d === "AppDevelopment") return "mobile-development";
  return "general";
}

interface FormState {
  name: string;
  email: string;
  company: string;
  message: string;
  website: string; // honeypot — must stay empty
}

const EMPTY: FormState = { name: "", email: "", company: "", message: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: FormState) {
  const e: Partial<Record<keyof FormState, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  else if (f.name.length > 100) e.name = "Please keep your name under 100 characters.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.company.length > 120) e.company = "Please keep this under 120 characters.";
  if (f.message.trim().length < 20) e.message = "Please tell us a little more (at least 20 characters).";
  else if (f.message.length > 5000) e.message = "Please keep your message under 5,000 characters.";
  return e;
}

export default function Contact() {
  const meta = getRouteMeta("/contact");
  const search = useSearch();
  const [service, setService] = useState<OptionKey>(() => resolveInitial(search));
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const mountedAt = useRef(Date.now());

  useEffect(() => setService(resolveInitial(search)), [search]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFallbackMailto(null);

    // Spam protection: honeypot + minimum fill time. Bots get a silent "success".
    if (form.website || Date.now() - mountedAt.current < 3000) {
      setSent(true);
      return;
    }

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }

    const option = OPTIONS.find((o) => o.key === service)!;
    // Parameter names are unchanged from the previous site so existing EmailJS templates keep working.
    const templateParams = {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || "Not Provided",
      divisionOfInterest: option.label,
      requestType: option.request,
      message: form.message.trim(),
    };

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_3istuoh";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_5kqsly5";
    const autoReplyTemplateId = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID || "template_wjleqrr";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "Da2Pz9G_UEDJ27-Qz";

    setSubmitting(true);
    try {
      await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (autoReplyTemplateId) {
        emailjs.send(serviceId, autoReplyTemplateId, templateParams, publicKey).catch((err: unknown) => {
          console.warn("Auto-reply email failed to send:", err);
        });
      }
      setSent(true);
      setForm(EMPTY);
      toast.success("Thank you — your enquiry has been sent.");
    } catch (err) {
      console.error("EmailJS submission error:", err);
      const subject = encodeURIComponent(`[${option.request}] ${templateParams.name} - ${templateParams.company}`);
      const body = encodeURIComponent(
        `Name: ${templateParams.name}\nEmail: ${templateParams.email}\nCompany: ${templateParams.company}\nInterest: ${option.label}\n\nMessage:\n${templateParams.message}`,
      );
      setFallbackMailto(`mailto:${SITE.email}?subject=${subject}&body=${body}`);
      toast.error("We could not send your message automatically. Use the email option below.");
    } finally {
      setSubmitting(false);
    }
  };

  const field = "peer w-full border-0 border-b border-bone/20 bg-transparent px-0 pb-3 pt-7 text-lg text-bone placeholder-transparent transition-colors focus:border-coral focus:outline-none focus:ring-0";
  const floatLabel = "t-mono pointer-events-none absolute left-0 top-1 text-ash transition-colors peer-focus:text-coral";

  return (
    <>
      {/* Toasts are only used on this page, so sonner stays out of the entry bundle. */}
      <Toaster theme="dark" position="bottom-right" />
      <section className="grain relative bg-obsidian pt-[calc(var(--header-h)+3rem)] text-bone">
        <div className="bg-drafting pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" aria-hidden />
        <div className="frame relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs crumbs={meta.crumbs} />
            <Annotation index="07">Contact</Annotation>
          </div>

          <div className="grid-editorial gap-y-16 pb-24 pt-14 md:pb-36 md:pt-24">
            {/* Left: statement + details */}
            <div className="col-span-4 md:col-span-5">
              <div className="md:sticky md:top-32">
                <h1 className="t-display">
                  <RevealText text="Have something" immediate className="block" />
                  <RevealText text="worth building?" immediate delay={0.15} className="t-serif block text-coral" />
                </h1>
                <p className="t-lede mt-8 max-w-md text-mist">
                  Tell us about it. We reply to every genuine enquiry within 24–48 business hours.
                </p>
                <dl className="mt-12 border-t border-bone/10">
                  <div className="border-b border-bone/10 py-5">
                    <dt className="t-mono text-ash">Email</dt>
                    <dd className="mt-1"><a href={`mailto:${SITE.email}`} className="link-sweep break-all text-lg">{SITE.email}</a></dd>
                  </div>
                  <div className="border-b border-bone/10 py-5">
                    <dt className="t-mono text-ash">Phone</dt>
                    <dd className="mt-1"><a href={SITE.phoneHref} className="link-sweep text-lg">{SITE.phoneDisplay}</a></dd>
                  </div>
                  <div className="border-b border-bone/10 py-5">
                    <dt className="t-mono text-ash">Based in</dt>
                    <dd className="mt-1 text-lg">{SITE.location} — working with clients remotely</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right: form */}
            <div className="col-span-4 md:col-span-6 md:col-start-7">
              {sent ? (
                <div className="flex min-h-[420px] flex-col justify-center border border-bone/10 p-8 md:p-12" role="status">
                  <p className="t-mono text-coral">Received</p>
                  <p className="t-h1 mt-6">Thank you.</p>
                  <p className="mt-4 max-w-md text-lg text-mist">Your message is with us. Expect a reply within 24–48 business hours.</p>
                  <button type="button" onClick={() => { setSent(false); mountedAt.current = Date.now(); }} className="link-sweep mt-10 self-start font-medium">
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate aria-describedby="form-note" className="space-y-10">
                  <fieldset>
                    <legend className="t-mono mb-5 text-ash">I'm interested in</legend>
                    <div className="flex flex-wrap gap-2">
                      {OPTIONS.map((o) => (
                        <label key={o.key} className="cursor-pointer">
                          <input
                            type="radio"
                            name="service"
                            value={o.key}
                            checked={service === o.key}
                            onChange={() => setService(o.key)}
                            className="peer sr-only"
                          />
                          <span className="inline-block rounded-full border border-bone/20 px-4 py-2 text-sm transition-colors hover:border-bone/60 peer-checked:border-coral peer-checked:bg-coral peer-checked:text-obsidian peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-coral">
                            {o.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">
                    {([
                      { n: "name", l: "Your name", type: "text", ac: "name", req: true },
                      { n: "email", l: "Email address", type: "email", ac: "email", req: true },
                    ] as const).map((f) => (
                      <div key={f.n} className="relative">
                        <input
                          id={`f-${f.n}`}
                          name={f.n}
                          type={f.type}
                          autoComplete={f.ac}
                          required={f.req}
                          placeholder={f.l}
                          value={form[f.n]}
                          onChange={onChange}
                          aria-invalid={!!errors[f.n]}
                          aria-describedby={errors[f.n] ? `e-${f.n}` : undefined}
                          className={field}
                        />
                        <label htmlFor={`f-${f.n}`} className={floatLabel}>{f.l} *</label>
                        {errors[f.n] && <p id={`e-${f.n}`} className="mt-2 text-sm text-coral-soft">{errors[f.n]}</p>}
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <input id="f-company" name="company" type="text" autoComplete="organization" placeholder="Company" value={form.company} onChange={onChange}
                      aria-invalid={!!errors.company} aria-describedby={errors.company ? "e-company" : undefined} className={field} />
                    <label htmlFor="f-company" className={floatLabel}>Company (optional)</label>
                    {errors.company && <p id="e-company" className="mt-2 text-sm text-coral-soft">{errors.company}</p>}
                  </div>

                  <div className="relative">
                    <textarea id="f-message" name="message" rows={6} required placeholder="Message" value={form.message} onChange={onChange}
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : "message-hint"} className={`${field} resize-none`} />
                    <label htmlFor="f-message" className={floatLabel}>What are you building? *</label>
                    {errors.message ? (
                      <p id="e-message" className="mt-2 text-sm text-coral-soft">{errors.message}</p>
                    ) : (
                      <p id="message-hint" className="mt-2 text-sm text-ash">Goals, timeline, anything already in place. No sensitive data, please.</p>
                    )}
                  </div>

                  {/* Honeypot: hidden from people and assistive tech */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                    <label htmlFor="f-website">Website</label>
                    <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
                  </div>

                  {fallbackMailto && (
                    <div className="border border-coral/40 bg-coral/10 p-5 text-sm" role="alert">
                      <p>Automatic delivery failed. You can send the same message from your email app:</p>
                      <a href={fallbackMailto} className="mt-3 inline-flex items-center gap-2 font-semibold text-coral underline-offset-4 hover:underline">
                        <Mail className="h-4 w-4" aria-hidden /> Email {SITE.email}
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <p id="form-note" className="max-w-xs text-sm text-ash">
                      By sending, you agree to our handling of your details as described in the <Link href="/privacy" className="underline underline-offset-2 hover:text-bone">Privacy Policy</Link>.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="group inline-flex items-center gap-4 rounded-full bg-coral py-2 pl-7 pr-2 font-medium text-obsidian transition-colors hover:bg-bone disabled:opacity-60"
                    >
                      {submitting ? "Sending…" : "Send enquiry"}
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-obsidian text-bone">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden />
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

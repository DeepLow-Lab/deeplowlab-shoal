import { useEffect, useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";

import { useT } from "@/i18n";
import { useLocale } from "@/i18n/LocaleProvider";

/* ------------------------------------------------------------------
 * EMAILJS PLACEHOLDERS — replace these three with your real values.
 * Dashboard: emailjs.com -> Email Services / Email Templates / Account.
 * ------------------------------------------------------------------ */
export const SHOAL_EMAILJS_SERVICE_ID = "service_6qpc93j";
export const SHOAL_EMAILJS_TEMPLATE_ID = "template_y3iy0hf";
export const SHOAL_EMAILJS_PUBLIC_KEY = "ebOjswkIDznfWOwK8";

const isConfigured = () => !SHOAL_EMAILJS_SERVICE_ID.startsWith("REPLACE_ME");
const projectTypes = new Set(["Surface", "Systems", "Automation", "Custom", "RD"]);

type TurnstileOptions = {
  sitekey: string;
  action: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
  theme?: "auto" | "light" | "dark";
};

type TurnstileApi = {
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

let turnstileLoadPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (turnstileLoadPromise) return turnstileLoadPromise;

  turnstileLoadPromise = new Promise((resolve, reject) => {
    const existingScript = document.querySelector<HTMLScriptElement>("#cf-turnstile-api");
    const script = existingScript ?? document.createElement("script");
    script.addEventListener(
      "load",
      () => {
        if (window.turnstile) resolve(window.turnstile);
        else reject(new Error("Turnstile loaded without its API."));
      },
      { once: true },
    );
    script.addEventListener("error", () => reject(new Error("Turnstile API failed to load.")), {
      once: true,
    });

    if (!existingScript) {
      script.id = "cf-turnstile-api";
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      document.head.append(script);
    }
  });

  return turnstileLoadPromise;
}

export function InquiryForm({
  accent = "trace",
  division,
  projectType,
  onSent,
  sendEmail = true,
}: {
  accent?: "trace" | "surface";
  division: "core" | "shoal";
  projectType?: string;
  onSent?: () => void;
  sendEmail?: boolean;
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "sent" | "error" | "notification-error"
  >("idle");
  const [message, setMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const t = useT();
  const locale = useLocale();

  const accentColor = accent === "trace" ? "var(--trace)" : "var(--surface)";
  const turnstileSiteKey = import.meta.env["VITE_TURNSTILE_SITE_KEY"];

  useEffect(() => {
    if (!turnstileSiteKey || !captchaRef.current) {
      setStatus("error");
      setMessage(t.inquiry.messages.configurationError);
      return;
    }

    let disposed = false;
    void loadTurnstile()
      .then((turnstile) => {
        if (disposed || !captchaRef.current) return;
        widgetIdRef.current = turnstile.render(captchaRef.current, {
          sitekey: turnstileSiteKey,
          action: "submit_lead",
          theme: "dark",
          callback: (token) => {
            setTurnstileToken(token);
            setMessage("");
            setStatus("idle");
          },
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => {
            setTurnstileToken("");
            setStatus("error");
            setMessage(t.inquiry.messages.captchaUnavailable);
          },
        });
      })
      .catch(() => {
        if (disposed) return;
        setStatus("error");
        setMessage(t.inquiry.messages.captchaUnavailable);
      });

    return () => {
      disposed = true;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [
    t.inquiry.messages.captchaUnavailable,
    t.inquiry.messages.configurationError,
    turnstileSiteKey,
  ]);

  function resetCaptcha() {
    setTurnstileToken("");
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const description = String(data.get("description") ?? "").trim();
    const submittedProjectType = String(data.get("project_type") ?? "").trim();
    const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"]?.trim();
    const supabaseAnonKey = import.meta.env["VITE_SUPABASE_ANON_KEY"]?.trim();

    if (!supabaseUrl || !supabaseAnonKey || !turnstileSiteKey) {
      setStatus("error");
      setMessage(t.inquiry.messages.configurationError);
      return;
    }
    if (submittedProjectType && !projectTypes.has(submittedProjectType)) {
      setStatus("error");
      setMessage(t.inquiry.messages.invalidProjectType);
      return;
    }
    if (!turnstileToken) {
      setStatus("error");
      setMessage(t.inquiry.messages.captchaRequired);
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(`${supabaseUrl.replace(/\/+$/, "")}/functions/v1/submit-lead`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseAnonKey,
        },
        body: JSON.stringify({
          name,
          email,
          division,
          language: locale,
          project_type: submittedProjectType || null,
          message: description,
          turnstileToken,
        }),
      });

      if (!response.ok) {
        resetCaptcha();
        setStatus("error");
        setMessage(
          response.status === 429 ? t.inquiry.messages.rateLimited : t.inquiry.messages.error,
        );
        return;
      }
    } catch {
      resetCaptcha();
      setStatus("error");
      setMessage(t.inquiry.messages.error);
      return;
    }

    resetCaptcha();
    if (sendEmail && isConfigured()) {
      try {
        await emailjs.send(
          SHOAL_EMAILJS_SERVICE_ID,
          SHOAL_EMAILJS_TEMPLATE_ID,
          {
            from_name: name,
            reply_to: email,
            project_type: submittedProjectType,
            message: description,
            site_language: locale,
          },
          { publicKey: SHOAL_EMAILJS_PUBLIC_KEY },
        );
      } catch {
        form.reset();
        onSent?.();
        setStatus("notification-error");
        setMessage(t.inquiry.messages.notificationError);
        return;
      }
    }

    setStatus("sent");
    setMessage(t.inquiry.messages.sent);
    form.reset();
    onSent?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="inq-name" className="mb-1.5 block font-mono text-[11px] text-dim">
          {t.inquiry.labels.name}
        </label>
        <input
          id="inq-name"
          name="name"
          required
          className="field-input"
          autoComplete="name"
          placeholder={t.inquiry.placeholders.name}
        />
      </div>

      <div>
        <label htmlFor="inq-email" className="mb-1.5 block font-mono text-[11px] text-dim">
          {t.inquiry.labels.email}
        </label>
        <input
          id="inq-email"
          name="email"
          type="email"
          required
          className="field-input"
          autoComplete="email"
          placeholder={t.inquiry.placeholders.email}
        />
      </div>

      {projectType !== undefined && (
        <div>
          <label htmlFor="inq-type" className="mb-1.5 block font-mono text-[11px] text-dim">
            {t.inquiry.labels.projectType}
          </label>
          <input
            id="inq-type"
            name="project_type"
            defaultValue={projectType}
            key={projectType}
            className="field-input"
            placeholder={t.inquiry.placeholders.projectType}
          />
        </div>
      )}

      <div>
        <label htmlFor="inq-desc" className="mb-1.5 block font-mono text-[11px] text-dim">
          {t.inquiry.labels.description}
        </label>
        <textarea
          id="inq-desc"
          name="description"
          rows={5}
          required
          className="field-input"
          placeholder={t.inquiry.placeholders.description}
        />
      </div>

      <div ref={captchaRef} />

      <button
        type="submit"
        disabled={status === "sending"}
        className={accent === "trace" ? "btn-trace w-full" : "btn-surface w-full"}
      >
        {status === "sending" ? t.inquiry.buttons.sending : t.inquiry.buttons.submit}
      </button>

      {message && (
        <p
          role="status"
          className="font-mono text-[11px]"
          style={{
            color:
              status === "error" || status === "notification-error"
                ? "var(--destructive)"
                : accentColor,
          }}
        >
          {message}
        </p>
      )}
    </form>
  );
}

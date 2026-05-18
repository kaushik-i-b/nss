"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { INDIA_STATES, getDistrictsForState } from "@/lib/india-states";
import { isValidFormspreeActionUrl, normalizeFormspreeUrl } from "@/lib/formspree-utils";
import { FORMSPREE_ENDPOINT } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success" | "error";

const initialForm = {
  name: "",
  email: "",
  state: "",
  district: "",
  age: "",
  role: "Volunteer",
  message: "",
};

type Props = {
  triggerLabel?: string;
  triggerClassName?: string;
};

export default function VolunteerSignup({
  triggerLabel = "Become a Volunteer",
  triggerClassName = "btn-primary",
}: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  /** Loaded from /volunteer-form.json on the server (editable without rebuild). */
  const [runtimeFormspreeUrl, setRuntimeFormspreeUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/volunteer-form.json", {
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = (await response.json()) as { formspreeUrl?: unknown };
        const url =
          typeof data.formspreeUrl === "string"
            ? normalizeFormspreeUrl(data.formspreeUrl)
            : "";
        if (cancelled || !url || !isValidFormspreeActionUrl(url)) return;
        setRuntimeFormspreeUrl(url);
      } catch {
        // ignore — fall back to build-time FORMSPREE_ENDPOINT
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const reset = () => {
    setForm(initialForm);
    setStatus("idle");
    setError(null);
  };

  const formspreeActionUrl = useMemo(() => {
    const fromRuntime =
      runtimeFormspreeUrl && isValidFormspreeActionUrl(runtimeFormspreeUrl)
        ? runtimeFormspreeUrl
        : "";
    const fromBuild = normalizeFormspreeUrl(FORMSPREE_ENDPOINT);
    const fallback = fromRuntime || fromBuild;
    return isValidFormspreeActionUrl(fallback) ? fallback : "";
  }, [runtimeFormspreeUrl]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setError(null);

    if (!formspreeActionUrl) {
      setError(
        "Volunteer form is not yet configured. Please email info@nssind.org directly."
      );
      setStatus("error");
      return;
    }

    try {
      const response = await fetch(formspreeActionUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `New NSS volunteer: ${form.name}`,
          name: form.name,
          email: form.email,
          state: form.state,
          district: form.district,
          age: form.age ? Number(form.age) : "",
          role: form.role,
          message: form.message,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          errors?: { message?: string }[];
          error?: string;
        };
        const fieldError = data.errors?.[0]?.message;
        setError(
          fieldError ??
            data.error ??
            "Could not register. Please try again."
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setError("Network error. Please try again.");
      setStatus("error");
    }
  };

  const update =
    (field: keyof typeof initialForm) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((prev) => {
        if (field === "state") {
          return { ...prev, state: event.target.value, district: "" };
        }
        return { ...prev, [field]: event.target.value };
      });
    };

  const districtOptions = useMemo(
    () => getDistrictsForState(form.state),
    [form.state]
  );

  const modal = open ? (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[color:var(--brand-blue-dark)]/70 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      onClick={(event) => {
        if (event.target === event.currentTarget) setOpen(false);
      }}
    >
          <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[color:var(--border)]">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[color:var(--brand-saffron)] font-bold">
                  Join the Movement
                </p>
                <h3 className="text-xl font-extrabold text-[color:var(--brand-blue)] mt-1">
                  National Secular Sangh — Volunteer Registration
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setOpen(false)}
                className="text-[color:var(--muted)] hover:text-[color:var(--brand-blue)] text-2xl leading-none"
              >
                ×
              </button>
            </div>

            {status === "success" ? (
              <div className="px-6 py-10 text-center">
                <div className="mx-auto w-14 h-14 rounded-full bg-[color:var(--brand-green)]/15 flex items-center justify-center text-3xl text-[color:var(--brand-green)]">
                  ✓
                </div>
                <h4 className="mt-4 text-xl font-bold text-[color:var(--brand-blue)]">
                  Welcome, fellow citizen.
                </h4>
                <p className="mt-2 text-[color:var(--muted)]">
                  Your registration is saved. Our district coordinator will reach
                  out within two working days.
                </p>
                <div className="mt-6 flex justify-center gap-3">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setOpen(false)}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={reset}
                  >
                    Register Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block text-sm">
                    <span className="font-semibold">Full name *</span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={update("name")}
                      className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
                    />
                  </label>
                  <label className="block text-sm">
                    <span className="font-semibold">Email *</span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={update("email")}
                      className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
                    />
                  </label>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block text-sm">
                    <span className="font-semibold">State / UT *</span>
                    <select
                      required
                      value={form.state}
                      onChange={update("state")}
                      className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)] bg-white"
                    >
                      <option value="">Select state…</option>
                      {INDIA_STATES.map((stateName) => (
                        <option key={stateName} value={stateName}>
                          {stateName}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm">
                    <span className="font-semibold">District *</span>
                    <select
                      required
                      value={form.district}
                      onChange={update("district")}
                      disabled={!form.state}
                      className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)] bg-white disabled:bg-[color:var(--brand-blue-soft)] disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {form.state
                          ? "Select district…"
                          : "Select state first"}
                      </option>
                      {districtOptions.map((districtName) => (
                        <option key={districtName} value={districtName}>
                          {districtName}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block text-sm sm:max-w-[50%]">
                  <span className="font-semibold">Age</span>
                  <input
                    type="number"
                    min="14"
                    max="120"
                    value={form.age}
                    onChange={update("age")}
                    className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
                  />
                </label>
                <label className="block text-sm">
                  <span className="font-semibold">Role interest</span>
                  <select
                    value={form.role}
                    onChange={update("role")}
                    className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)] bg-white"
                  >
                    <option>Volunteer</option>
                    <option>Youth Leader</option>
                    <option>Partner / Organisation</option>
                    <option>Mentor</option>
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="font-semibold">Why do you want to join?</span>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={update("message")}
                    className="mt-1 w-full rounded-md border border-[color:var(--border)] px-3 py-2 outline-none focus:border-[color:var(--brand-blue)]"
                  />
                </label>

                {error ? (
                  <p className="text-sm text-red-600">{error}</p>
                ) : null}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "Registering…" : "Register as Volunteer"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="btn-secondary w-full sm:w-auto"
                  >
                    Cancel
                  </button>
                </div>
                <p className="text-xs text-[color:var(--muted)]">
                  Submissions are sent securely via Formspree to our team at
                  info@nssind.org and handled according to our privacy
                  practices.
                </p>
              </form>
            )}
          </div>
        </div>
      ) : null;

  return (
    <>
      <button
        type="button"
        className={triggerClassName}
        onClick={(event) => {
          event.stopPropagation();
          reset();
          setOpen(true);
        }}
      >
        {triggerLabel}
      </button>
      {mounted && modal ? createPortal(modal, document.body) : null}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Copy } from "lucide-react";

export default function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const pending = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (status !== "copied") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyEmail() {
    if (pending.current) return;
    pending.current = true;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    } finally {
      pending.current = false;
    }
  }

  return (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={copyEmail}
        disabled={status === "copying" || status === "copied"}
        aria-label={status === "copied" ? "Email copied" : status === "copying" ? "Copying email" : "Copy email address"}
        title={status === "copied" ? "Copied" : "Copy email"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[var(--secondary-accent)] hover:bg-[var(--post-it)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-default"
      >
        {status === "copied" ? (
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <motion.path
              d="M5 12.5L9.5 17L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: reduceMotion ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.3, ease: "easeOut" }}
            />
          </svg>
        ) : <Copy className="h-4 w-4" aria-hidden="true" />}
      </button>
      <span role="status" className={status === "error" ? "sketch-card absolute right-0 top-full z-10 w-60 max-w-[75vw] break-words p-3 text-base text-foreground" : "sr-only"}>
        {status === "copied" ? "Email address copied to clipboard." : status === "error" ? `Couldn't copy. Select this address to copy manually: ${email}` : ""}
      </span>
    </div>
  );
}

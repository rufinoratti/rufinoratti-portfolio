"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setStatus("copied"),
      () => setStatus("failed"),
    );

  const label = {
    idle: "Copiar email",
    copied: "Email copiado",
    failed: "No se pudo copiar",
  }[status];

  return (
    <button
      type="button"
      onClick={copy}
      className="button cursor-pointer border-[1.5px] border-ink/35 hover:border-ink focus-visible:outline-ink"
    >
      {status === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}

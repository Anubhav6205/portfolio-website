import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How the personal Gmail reader used by Anubhav Gupta handles data.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

const sections = [
  {
    title: "What this covers",
    body: "A private tool called Antigravity Gmail, which only its owner, Anubhav Gupta, uses. It reads the owner's own Gmail mailbox so a personal assistant can summarise recent mail. It is not offered to anyone else.",
  },
  {
    title: "What it accesses",
    body: "Read-only access to the owner's Gmail (messages, threads, labels and drafts). It cannot send, delete or change anything in the mailbox.",
  },
  {
    title: "How data is handled",
    body: "Everything runs on the owner's own computer. Mail content is read on request, shown to the owner and not stored on any server I run. It is not sold, shared, or used for advertising. Mail content is not used to train any model.",
  },
  {
    title: "Storage of credentials",
    body: "The sign-in token for the Google account is kept in a private folder on the owner's computer and is never published.",
  },
  {
    title: "Revoking access",
    body: "Access can be removed at any time from the Google Account security page under third-party access. Removing it stops the tool from reading mail.",
  },
  {
    title: "Contact",
    body: `Questions can be sent to ${profile.email}.`,
  },
];

export default function Privacy() {
  return (
    <section className="pt-32 pb-24">
      <div className="container-x">
        <Link href="/" className="label inline-flex items-center gap-2 text-muted hover:text-fg">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
        <p className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="text-accent">Legal</span> / Privacy policy
        </p>
        <h1 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,6vw,4.2rem)] leading-[1.02] text-fg">
          Privacy policy
        </h1>
        <p className="mt-4 text-sm text-muted">Last updated 15 December 2026</p>
        <div className="mt-12 max-w-2xl space-y-10">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{s.title}</h2>
              <p className="mt-3 text-lg text-fg-soft">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

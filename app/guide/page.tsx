import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const PDF = "/guide/vibe-coder-guide.pdf";
const title = "The Vibe Coder’s Guide to What Runs Behind Your App";
const description =
  "A free 48-page PDF explaining 39 engineering topics in plain language, for people who build apps with AI and don’t write code.";

export const metadata: Metadata = {
  title: `${title} — Costa Henry`,
  description,
  alternates: { canonical: "/guide" },
  openGraph: {
    title,
    description,
    url: "/guide",
    type: "article",
    images: [{ url: "/guide/share.jpg", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/guide/share.jpg"] },
};

const parts = [
  {
    name: "Foundations and safety",
    topics: ["Docker", "CORS", "Timeouts", "Retries", "Cron jobs", "Webhooks", "Backups", "OAuth", "SQL injection", "XSS"],
  },
  {
    name: "Protecting and growing the app",
    topics: ["Rate limiting", "Database indexing", "Load balancing", "Memory leaks", "Secrets management", "WebSockets", "Kubernetes", "TCP and UDP", "Feature flags", "Database migrations"],
  },
  {
    name: "Speed, queues and traffic",
    topics: ["N+1 queries", "Connection pooling", "Reverse proxies", "API gateways", "Message queues", "Pub/sub", "JWT rotation", "DDoS protection", "Race conditions", "Deadlocks"],
  },
  {
    name: "Growing up safely",
    topics: ["Horizontal scaling", "Cache invalidation", "Exponential backoff", "Idempotency keys", "Circuit breakers", "Dead letter queues", "Canary releases", "P99 latency", "Backpressure"],
  },
];

const questions = [
  "If we lose this data, how do we get it back?",
  "What if the other service never answers?",
  "What stops somebody doing this 1,000 times?",
  "What if two people do it at the same moment?",
  "What if the same person presses twice?",
];

function DownloadButton({ onGold = false }: { onGold?: boolean }) {
  return (
    <div>
      <a
        href={PDF}
        download="Vibe Coder Guide - Costa Henry.pdf"
        className={`inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-lg font-bold transition ${
          onGold ? "bg-[#171a18] text-[#f8f7f2] hover:bg-[#2f332f]" : "bg-gold text-on-gold hover:bg-gold-hover"
        }`}
      >
        <Download aria-hidden="true" className="h-5 w-5" />
        Download the free PDF
      </a>
      <p className={`mt-3 text-sm font-medium ${onGold ? "text-[#2c2a1c]" : "text-muted"}`}>
        48 pages, about 1 MB. No sign-up.{" "}
        <a href={PDF} className="font-bold underline underline-offset-4">
          Read it in your browser
        </a>
      </p>
    </div>
  );
}

export default function GuidePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-canvas">
      <Navbar />

      <section className="pb-16 pt-28 text-ink sm:pt-32 lg:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              You don’t need to write code to run a serious app. You do need to know what can go
              wrong, and what to ask the person or AI building it. This guide explains 39 topics in
              plain language, one page each.
            </p>
            <div className="mt-9">
              <DownloadButton />
            </div>
          </div>
          <Image
            src="/guide/cover.webp"
            alt="Cover of the guide"
            width={800}
            height={1133}
            loading="eager"
            sizes="(min-width: 1024px) 380px, 70vw"
            className="mx-auto w-[70%] max-w-[380px] rounded-lg shadow-2xl shadow-black/25 lg:w-full"
          />
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Every topic follows the same five steps
            </h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {[
                ["Picture it", "A comparison with everyday life or hospital work."],
                ["How it works", "The idea itself, with a short diagram."],
                ["What goes wrong", "The mistake to watch for."],
                ["What to do", "Practical advice for a small app or new business."],
                ["Ask your builder", "A question to use for every new feature."],
              ].map(([term, detail]) => (
                <div key={term} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="font-extrabold text-ink">{term}</dt>
                  <dd className="leading-7 text-muted">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Image
            src="/guide/sample.webp"
            alt="Sample page from the guide, explaining backups"
            width={900}
            height={1274}
            sizes="(min-width: 1024px) 440px, 90vw"
            className="mx-auto w-full max-w-[440px] rounded-lg border border-line shadow-xl shadow-black/10"
          />
        </div>
      </section>

      <section className="bg-surface-2 py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">The 39 topics</h2>
          <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {parts.map((part, index) => {
              const start = parts.slice(0, index).reduce((total, item) => total + item.topics.length, 1);
              return (
                <div key={part.name}>
                  <h3 className="text-lg font-extrabold leading-snug text-ink lg:min-h-[3.5rem]">{part.name}</h3>
                  <ol start={start} className="mt-4 space-y-2.5">
                    {part.topics.map((topic, topicIndex) => (
                      <li key={topic} className="flex gap-3 text-ink-soft">
                        <span aria-hidden="true" className="w-6 shrink-0 font-bold tabular-nums text-gold-text">
                          {start + topicIndex}
                        </span>
                        {topic}
                      </li>
                    ))}
                  </ol>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Five questions to ask before you approve a feature
            </h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-muted">
              The guide shows what a good answer sounds like. It also includes an emergency guide, a
              monthly routine and a message you can send your builder to check your app today.
            </p>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {questions.map((question, index) => (
              <li key={question} className="flex gap-5 py-5 text-lg font-bold leading-7 text-ink sm:text-xl">
                <span aria-hidden="true" className="text-gold-text">{index + 1}</span>
                {question}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#f6bd12] py-16 text-[#171a18]">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Take it with you</h2>
            <p className="mt-3 text-lg leading-8 text-[#2c2a1c]">
              Written by Costa Henry, Medical Personnel and digital builder in Dar es Salaam.
              Questions or corrections? Write to{" "}
              <a href="mailto:hello@justcosta.org" className="font-bold underline underline-offset-4">
                hello@justcosta.org
              </a>
              .
            </p>
          </div>
          <DownloadButton onGold />
        </div>
      </section>

      <Footer />
    </main>
  );
}

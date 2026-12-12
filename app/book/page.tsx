import type { Metadata } from "next";
import Link from "next/link";
import { MarketingPageShell } from "@/components/layout/MarketingPageShell";
import { MKT } from "@/lib/marketing-ui";
import { marketingAbsoluteUrl } from "@/lib/config";
import { BreadcrumbStructuredData, FAQStructuredData } from "@/lib/schema";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";

const canonical = marketingAbsoluteUrl("/book");
const og = marketingAbsoluteUrl("/opengraph-image");
const CAL_URL = "https://cal.com/nomoexam";

export const metadata: Metadata = {
  title: "Book a Call — Schools, Teachers, Parents & Partnerships | NomoExam",
  description:
    "Schedule a quick 1-on-1 call with the NomoExam team. Get a live walkthrough for AP Cybersecurity, SAT & ACT prep, teacher dashboards, or school onboarding.",
  alternates: { canonical },
  keywords: [
    "book a call NomoExam",
    "NomoExam demo",
    "AP Cybersecurity school onboarding",
    "SAT prep teacher dashboard",
    "NomoExam consultation",
  ],
  openGraph: {
    title: "Book a Call with NomoExam",
    description:
      "Schedule a 15-minute call for AP Cybersecurity, SAT & ACT prep, teacher accounts, or school partnerships.",
    url: canonical,
    siteName: "NomoExam",
    type: "website",
    images: [{ url: og, width: 1200, height: 630, alt: "Book a Call with NomoExam" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Call with NomoExam",
    description:
      "Schedule a 15-minute call for AP Cybersecurity, SAT & ACT prep, teacher accounts, or school partnerships.",
    images: [og],
  },
};

const FAQS = [
  {
    question: "How long is the call and who will I speak with?",
    answer:
      "Calls are 15–20 minutes directly with the NomoExam team—no high-pressure sales script. We focus on answering your questions and showing you how the platform fits your goals.",
  },
  {
    question: "Can teachers or AP Coordinators book a call for classroom use?",
    answer:
      "Yes. We walk teachers, tutors, and AP Coordinators through our AP Cybersecurity (60 MCQs + 3 FRQs) and Digital SAT practice sets, student progress tracking, and classroom onboarding.",
  },
  {
    question: "Can parents or students book a call before subscribing?",
    answer:
      "Of course. If you want to see how NomoExam's AI tutor, study plans, and full-length mock tests work before starting, book a slot and we will walk you through it live.",
  },
  {
    question: "What if I just have a quick question instead of a call?",
    answer:
      "You can also reach us anytime via our Contact page or email support@nomoexam.com and we will reply the same day.",
  },
];

export default function BookPage() {
  return (
    <MarketingPageShell>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", url: marketingAbsoluteUrl("/") },
          { name: "Book a Call", url: canonical },
        ]}
      />
      <FAQStructuredData faqs={FAQS} />

      <main>
        <section className={`${MKT.pageSection} pb-20 pt-28 md:pb-28 md:pt-36`}>
          <div className={`${MKT.container} mx-auto max-w-4xl`}>
            {/* Header */}
            <div className="mb-12 text-center">
              <div className={`${MKT.badgeLight} mx-auto mb-4 inline-flex items-center gap-2`}>
                <Calendar className="h-4 w-4" />
                <span>1-on-1 Consultation &amp; Live Demo</span>
              </div>
              <h1 className={`${MKT.h1OnLight} mb-4`}>Book a Call with NomoExam</h1>
              <p className="mx-auto max-w-2xl text-base font-medium leading-relaxed text-neutral-600 md:text-lg">
                Whether you&apos;re a teacher setting up AP Cybersecurity for your class, a parent
                evaluating SAT prep, or a school partner—pick a time that works for you.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={CAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-13 items-center gap-2 rounded-full bg-neutral-900 px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800"
                >
                  Schedule on Cal.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  href="/try-free"
                  className="inline-flex h-13 items-center gap-2 rounded-full border border-black/15 bg-white px-7 py-3.5 text-base font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
                >
                  Try practice tests free
                </Link>
              </div>
              <p className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-neutral-500">
                <Clock className="h-3.5 w-3.5" />
                15-minute video call · Instant calendar confirmation · No obligation
              </p>
            </div>

            {/* Who it's for */}
            <div className="mb-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
                <Users className="mb-3 h-6 w-6 text-neutral-900" />
                <h2 className="font-barlow mb-2 text-lg font-bold text-neutral-900">
                  Teachers &amp; Schools
                </h2>
                <p className="text-sm font-medium leading-relaxed text-neutral-600">
                  Walk through AP Cybersecurity &amp; Digital SAT mock exams, student analytics, and
                  classroom onboarding.
                </p>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
                <GraduationCap className="mb-3 h-6 w-6 text-neutral-900" />
                <h2 className="font-barlow mb-2 text-lg font-bold text-neutral-900">
                  Students &amp; Parents
                </h2>
                <p className="text-sm font-medium leading-relaxed text-neutral-600">
                  See how Nomo AI tutoring, personalized study plans, and parent progress dashboards
                  work together.
                </p>
              </div>

              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm">
                <ShieldCheck className="mb-3 h-6 w-6 text-neutral-900" />
                <h2 className="font-barlow mb-2 text-lg font-bold text-neutral-900">
                  Partnerships &amp; Tutors
                </h2>
                <p className="text-sm font-medium leading-relaxed text-neutral-600">
                  Discuss multi-student tutor accounts, custom exam needs, or institutional
                  collaborations.
                </p>
              </div>
            </div>

            {/* What we cover */}
            <div className="mb-12 rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm md:p-8">
              <h2 className="font-barlow mb-4 text-2xl font-bold text-neutral-900">
                What we&apos;ll cover in 15 minutes
              </h2>
              <ul className="grid gap-3 md:grid-cols-2">
                {[
                  "Live tour of AP Cybersecurity (60 MCQs + 3 FRQs) & Digital SAT tests",
                  "How Nomo AI explains wrong answers step-by-step",
                  "Parent & teacher progress tracking dashboards",
                  "Personalized study plans & Android mobile access",
                  "Simple $4.99/month per exam pricing & school options",
                  "Answers to any curriculum or technical questions",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-neutral-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neutral-900" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQs */}
            <section>
              <h2 className="font-barlow mb-6 text-2xl font-bold text-neutral-900">
                Common questions before booking
              </h2>
              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-black/[0.08] bg-white p-5 open:shadow-sm"
                  >
                    <summary className="cursor-pointer list-none font-barlow text-base font-bold text-neutral-900 marker:hidden">
                      {faq.question}
                    </summary>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </section>
      </main>
    </MarketingPageShell>
  );
}

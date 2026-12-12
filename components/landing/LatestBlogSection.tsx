"use client";

import Link from "next/link";
import { BLOG_POSTS, formatBlogDate } from "@/lib/blog-posts";
import { MKT } from "@/lib/marketing-ui";
import { ArrowRight, CalendarDays, Clock, Newspaper } from "lucide-react";

const FEATURED_SLUGS = [
  "what-is-ap-cybersecurity-exam-course-guide",
  "ap-cybersecurity-vs-ap-computer-science-principles-csa",
  "ap-cybersecurity-frq-device-security-analysis-guide",
  "where-to-find-ap-cybersecurity-practice-questions-tests",
  "why-bluebook-practice-scores-are-higher-than-real-sat",
  "hardest-digital-sat-math-module-2-questions",
];

export function LatestBlogSection() {
  const posts = FEATURED_SLUGS.map((slug) =>
    BLOG_POSTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className={`${MKT.pageSection} border-t border-black/[0.06] py-16 md:py-24`}>
      <div className={`${MKT.container} mx-auto max-w-6xl`}>
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className={`${MKT.badgeLight} mb-3 inline-flex items-center gap-2`}>
              <Newspaper className="h-4 w-4" />
              <span>Exam Strategy & Guides</span>
            </div>
            <h2 className="font-barlow text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
              Latest from the NomoExam Blog
            </h2>
            <p className="mt-2 text-base font-medium text-neutral-600">
              Deep-dive syllabus breakdowns, FRQ walkthroughs, and score-boosting study plans for AP Cybersecurity and the Digital SAT.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 shadow-sm transition-colors hover:bg-neutral-100"
          >
            View all {BLOG_POSTS.length} articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-black/[0.08] bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium text-neutral-500">
                <span className="rounded-full bg-neutral-100 px-3 py-1 font-semibold text-neutral-700">
                  {post.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readingTime} min
                </span>
              </div>
              <h3 className="font-barlow mb-2.5 text-lg font-bold leading-snug text-neutral-900 transition-colors group-hover:text-neutral-700">
                {post.title}
              </h3>
              <p className="mb-4 flex-1 text-sm font-medium leading-relaxed text-neutral-600">
                {post.excerpt}
              </p>
              <div className="mt-auto flex items-center justify-between text-xs font-medium text-neutral-500">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {formatBlogDate(post.date)}
                </span>
                <span className="font-semibold text-neutral-900 transition-transform group-hover:translate-x-1">
                  Read →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

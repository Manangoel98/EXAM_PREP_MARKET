"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAppUrl } from "@/lib/config";

/**
 * Marketing Site Header - Links to student app for auth/dashboard
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollY } = useScroll();
  const scrollBlend = useTransform(scrollY, [8, 140], [0, 1], { clamp: true });
  const navBlend = useTransform(scrollBlend, (v) => (isHome ? v : 1));

  const shellBg = useTransform(navBlend, (p) => `rgba(255,255,255,${0.03 + p * 0.65})`);
  const shellBorder = useTransform(navBlend, (p) =>
    p < 0.5 ? `rgba(255,255,255,${0.2 + p * 0.15})` : `rgba(0,0,0,${0.08 + (p - 0.5) * 0.08})`,
  );
  const shellShadow = useTransform(navBlend, (p) => {
    const y = 12 + p * 10;
    const blur = 40 + p * 20;
    const alpha = 0.4 - p * 0.2;
    return `0 ${y}px ${blur}px -12px rgba(0,0,0,${alpha})`;
  });
  const labelColor = useTransform(navBlend, [0, 1], ["rgba(255,255,255,0.95)", "rgba(23,23,23,0.88)"]);

  const [lightChrome, setLightChrome] = useState(!isHome);
  useMotionValueEvent(navBlend, "change", (v) => {
    setLightChrome(v > 0.52);
  });

  const [open, setOpen] = useState(false);

  const linkHoverBg = lightChrome ? "hover:bg-black/[0.06]" : "hover:bg-white/10";

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[100] flex justify-center px-3 pt-3 sm:px-4 md:top-4 md:px-6">
        <motion.div
          className="flex w-full max-w-5xl items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 md:px-5 md:py-3 shadow-2xl"
          style={{
            backgroundColor: shellBg,
            borderColor: shellBorder,
            boxShadow: shellShadow,
            backdropFilter: "saturate(150%) blur(50px)",
            WebkitBackdropFilter: "saturate(150%) blur(50px)",
          }}
        >
          <Link href="/" className="flex min-h-11 min-w-0 shrink-0 items-center gap-2.5 py-1">
            <Image
              src="/logo-icon.png"
              alt="Nomoexam"
              width={40}
              height={40}
              className="h-9 w-9 rounded-xl object-cover shadow-sm md:h-10 md:w-10"
              unoptimized
              priority
            />
            <motion.span
              className="font-barlow text-base font-semibold tracking-tight md:text-lg"
              style={{ color: labelColor }}
            >
              Nomoexam
            </motion.span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/ap-cybersecurity-prep-app"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname.startsWith('/ap-cybersecurity')
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                AP Cyber
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/blog"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname.startsWith('/blog')
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                Blog
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/#product-tour"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname === '/' && typeof window !== 'undefined' && window.location.hash === '#product-tour'
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                Product
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/how-it-works"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname === '/how-it-works'
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                How it works
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/guides"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname.startsWith('/guides') ||
                  pathname.startsWith('/sat-') ||
                  pathname === '/digital-sat-format' ||
                  pathname === '/what-is-a-good-sat-score'
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                Guides
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/pricing"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname === '/pricing'
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                Pricing
              </Link>
            </motion.div>
            <motion.div style={{ color: labelColor }}>
              <Link
                href="/contact"
                className={`flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  pathname === '/contact'
                    ? lightChrome ? 'bg-black/[0.08]' : 'bg-white/15'
                    : linkHoverBg
                }`}
              >
                Contact
              </Link>
            </motion.div>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="https://cal.com/nomoexam"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="sm"
                className={`rounded-full font-barlow font-medium transition-all duration-500 ease-out ${
                  lightChrome ? "text-neutral-800 hover:bg-black/[0.06]" : "text-white hover:bg-white/10"
                }`}
              >
                Book a call
              </Button>
            </a>
            <a href={getAppUrl("/auth")}>
              <Button
                variant="ghost"
                size="sm"
                className={`rounded-full font-barlow font-medium transition-all duration-500 ease-out ${
                  lightChrome ? "text-neutral-800 hover:bg-black/[0.06]" : "text-white hover:bg-white/10"
                }`}
              >
                Sign in
              </Button>
            </a>
            <Link href="/pricing">
              <Button
                size="sm"
                className={`rounded-full px-4 font-barlow font-semibold transition-all duration-500 ease-out ${
                  lightChrome
                    ? "bg-neutral-900 text-white hover:bg-neutral-800"
                    : "bg-white text-neutral-900 hover:bg-white/90"
                }`}
              >
                Get access
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <motion.button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg lg:hidden"
            style={{ color: labelColor }}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 top-[4.75rem] z-[99] max-h-[min(70vh,calc(100dvh-6rem))] overflow-y-auto rounded-2xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:inset-x-4 sm:top-[5.25rem] lg:hidden"
          >
            <div className="flex flex-col gap-1 font-barlow">
              <Link
                href="/ap-cybersecurity-prep-app"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                AP Cybersecurity
              </Link>
              <Link
                href="/blog"
                className="rounded-lg px-3 py-3 text-base font-semibold text-neutral-900"
                onClick={() => setOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/#product-tour"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                Product
              </Link>
              <Link
                href="/how-it-works"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                How it works
              </Link>
              <Link
                href="/guides"
                className="rounded-lg px-3 py-3 text-base font-semibold text-neutral-900"
                onClick={() => setOpen(false)}
              >
                SAT study guides
              </Link>
              <Link
                href="/pricing"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                Pricing
              </Link>
              <Link
                href="/contact"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/features/nomo-ai"
                className="rounded-lg px-3 py-3 text-base text-neutral-800"
                onClick={() => setOpen(false)}
              >
                Nomo AI
              </Link>
              <hr className="my-2 border-black/10" />
              <a
                href="https://cal.com/nomoexam"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                <Button variant="outline" className="mt-1 w-full rounded-full" size="lg">
                  Book a call
                </Button>
              </a>
              <a href={getAppUrl("/auth")} onClick={() => setOpen(false)}>
                <Button variant="outline" className="mt-1 w-full rounded-full" size="lg">
                  Sign in
                </Button>
              </a>
              <Link href="/pricing" onClick={() => setOpen(false)}>
                <Button className="mt-2 w-full rounded-full" size="lg">
                  Get access
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

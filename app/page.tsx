/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type Feature = {
  title: string;
  description: string;
  badge?: string;
};

type Step = {
  title: string;
  description: string;
  icon: string;
};

type PricingPlan = {
  name: string;
  price: string;
  description: string;
  groups: string;
  highlighted?: boolean;
};

type FAQItem = {
  question: string;
  answer: string;
};

const navItems: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const steps: Step[] = [
  {
    title: "Connect WhatsApp",
    description: "Securely connect your WhatsApp account to WABot in minutes.",
    icon: "①",
  },
  {
    title: "Select your group",
    description:
      "Pick the paid group you want to automate and set your rules.",
    icon: "②",
  },
  {
    title: "Members pay monthly",
    description:
      "Share your payment link. WABot tracks active subscriptions for you.",
    icon: "③",
  },
  {
    title: "Bot removes unpaid users",
    description:
      "Members who don’t pay on time are removed from the group automatically.",
    icon: "④",
  },
];

const features: Feature[] = [
  {
    title: "Automated payment enforcement",
    description:
      "Never chase payments again. WABot checks who's paid and who hasn't, 24/7.",
    badge: "Core",
  },
  {
    title: "WhatsApp session management",
    description:
      "Securely manage your WhatsApp sessions with auto-reconnect and health checks.",
  },
  {
    title: "Safe removal system",
    description:
      "Grace periods, reminders, and safeguards so you never remove the wrong member.",
  },
  {
    title: "Invite link automation",
    description:
      "Automatically generate, rotate, and send invite links to paying members.",
  },
  {
    title: "Ban risk mitigation",
    description:
      "Smart rate limiting and human-like behavior to keep your account safe.",
  },
  {
    title: "Analytics dashboard",
    description:
      "Track MRR, churn, and member counts across all your paid groups.",
    badge: "Soon",
  },
];

const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$19",
    description: "Perfect for your first paid WhatsApp group.",
    groups: "1 WhatsApp group",
  },
  {
    name: "Pro",
    price: "$39",
    description: "Scale to multiple groups with priority support.",
    groups: "3 WhatsApp groups",
    highlighted: true,
  },
];

const faqs: FAQItem[] = [
  {
    question: "Is my WhatsApp account safe?",
    answer:
      "Yes. WABot uses official best practices, device-level security, and human-like automation patterns to minimize ban risk. We never ask for your password or store your messages.",
  },
  {
    question: "How does payment work?",
    answer:
      "You connect your preferred payment provider. Members pay via a secure checkout link. Once payment is confirmed, WABot grants or revokes access automatically.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. You can cancel your subscription at any time. Your groups will simply stop syncing, and no new members will be removed.",
  },
  {
    question: "Do you support multiple groups?",
    answer:
      "Yes. The Pro plan supports up to 3 WhatsApp groups per account. Higher limits are available on request.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
  viewport: { once: true, amount: 0.3 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const scrollToSection = (id: string) => {
  if (typeof document === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/90 shadow-[0_0_40px_rgba(16,185,129,0.7)]">
            <span className="text-lg font-semibold text-slate-950">W</span>
          </div>
          <span className="text-base font-semibold tracking-tight text-slate-50">
            WABot
          </span>
        </div>

        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollToSection(item.href.replace("#", ""))}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-slate-100 shadow-sm transition hover:border-emerald-400/60 hover:text-white md:inline-flex">
            Login
          </button>
          <button
            onClick={() => scrollToSection("pricing")}
            className="rounded-full bg-emerald-400 px-4 py-1.5 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_rgba(16,185,129,0.65)] transition hover:bg-emerald-300 active:scale-[0.98]"
          >
            Start Now
          </button>
        </div>
      </div>
    </header>
  );
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-72 w-[480px] -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[80px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:flex-row lg:items-start lg:pb-28 lg:pt-24 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="max-w-xl text-center lg:flex-1 lg:text-left"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-100 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Built for paid WhatsApp communities
          </div>
          <h1 className="bg-gradient-to-b from-slate-50 to-slate-300 bg-clip-text text-balance text-3xl font-semibold tracking-tight text-transparent sm:text-4xl md:text-5xl">
            Monetize Your WhatsApp Group Automatically
          </h1>
          <p className="mt-4 max-w-lg text-balance text-sm leading-relaxed text-slate-300 sm:text-base">
            Charge members monthly, grant access instantly, and automatically
            remove unpaid members from your WhatsApp groups. WABot runs in the
            background so you can focus on delivering value, not chasing
            payments.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              onClick={() => scrollToSection("pricing")}
              className="group inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_18px_60px_rgba(16,185,129,0.70)] transition hover:bg-emerald-300 active:scale-[0.98]"
            >
              Start Free
              <span className="ml-1 text-xs text-emerald-900/80">
                — no card required
              </span>
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-slate-50 backdrop-blur transition hover:border-emerald-400/60 hover:bg-white/10"
            >
              Watch Demo
            </button>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400 lg:justify-start">
            <span>Trusted by trading signal groups, coaches & creators</span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:inline-block" />
            <span className="hidden sm:inline-block">
              Designed for trading, crypto, coaching & paid communities
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative w-full max-w-md lg:flex-1"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-emerald-500/20 via-sky-500/10 to-transparent blur-3xl" />

          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 shadow-[0_22px_80px_rgba(15,23,42,0.9)] backdrop-blur-2xl">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 shadow-[0_0_24px_rgba(16,185,129,0.8)]">
                  <span className="text-sm font-semibold text-slate-950">
                    WA
                  </span>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-100">
                    WABot Control Center
                  </p>
                  <p className="text-[11px] text-emerald-300">
                    3 active paid groups
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                Live
              </span>
            </div>

            <div className="mt-4 grid gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-3 sm:grid-cols-[1.3fr,1fr]">
              <div className="space-y-2">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
                  Group membership
                </p>
                <div className="space-y-2">
                  <MockChatBubble
                    name="Premium Signals"
                    amount="$39 / month"
                    status="Paid · Auto-renew"
                    tone="success"
                  />
                  <MockChatBubble
                    name="Pro Coaching Circle"
                    amount="$59 / month"
                    status="Overdue · 2 days"
                    tone="warning"
                  />
                  <MockChatBubble
                    name="VIP Crypto Alpha"
                    amount="$79 / month"
                    status="Unpaid · scheduled removal"
                    tone="danger"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-white/10 bg-gradient-to-b from-emerald-500/20 via-emerald-500/10 to-slate-900/90 p-3">
                <p className="text-[11px] font-medium uppercase tracking-wide text-slate-100">
                  This month
                </p>
                <div className="flex items-end gap-3">
                  <p className="text-2xl font-semibold text-slate-50">
                    $4,820
                  </p>
                  <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-medium text-emerald-200">
                    +18.2%
                  </span>
                </div>
                <p className="text-[11px] text-slate-200">
                  Recurring revenue across all paid WhatsApp groups.
                </p>
                <div className="mt-2 h-16 rounded-lg bg-slate-900/60 p-1">
                  <div className="flex h-full items-end gap-1">
                    {[30, 55, 40, 70, 65, 90, 80].map((h, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-full bg-gradient-to-t from-emerald-500 to-emerald-300"
                        style={{ height: `${h}%`, opacity: 0.4 + idx * 0.08 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-400/40 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-100">
              <span>WABot will remove 7 unpaid members in 3 hours.</span>
              <span className="rounded-full bg-emerald-400/90 px-2 py-0.5 text-[10px] font-semibold text-slate-950">
                Auto-enforce
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MockChatBubble = ({
  name,
  amount,
  status,
  tone,
}: {
  name: string;
  amount: string;
  status: string;
  tone: "success" | "warning" | "danger";
}) => {
  const toneMap: Record<
    typeof tone,
    { dot: string; pill: string; pillText: string }
  > = {
    success: {
      dot: "bg-emerald-400",
      pill: "bg-emerald-500/15 text-emerald-200",
      pillText: "Active",
    },
    warning: {
      dot: "bg-amber-400",
      pill: "bg-amber-500/15 text-amber-100",
      pillText: "Reminder sent",
    },
    danger: {
      dot: "bg-rose-400",
      pill: "bg-rose-500/15 text-rose-100",
      pillText: "Removal queued",
    },
  };

  const styles = toneMap[tone];

  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2.5 text-[11px] text-slate-100">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20">
          <span className={`h-2 w-2 rounded-full ${styles.dot}`} />
        </div>
        <div>
          <p className="text-[11px] font-medium">{name}</p>
          <p className="text-[10px] text-slate-400">{status}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-[11px] font-semibold text-emerald-200">
          {amount}
        </span>
        <span
          className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${styles.pill}`}
        >
          {styles.pillText}
        </span>
      </div>
    </div>
  );
};

const Problem = () => {
  return (
    <section
      id="problem"
      className="border-b border-white/10 bg-slate-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="rounded-3xl border border-red-400/15 bg-gradient-to-br from-red-500/5 via-slate-900 to-slate-950 px-6 py-8 shadow-[0_18px_60px_rgba(15,23,42,0.9)] sm:px-10 sm:py-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-300/80">
            The problem
          </p>
          <h2 className="mt-3 text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Managing paid WhatsApp groups manually is a full-time job.
          </h2>
          <div className="mt-5 grid gap-5 text-sm text-slate-300 sm:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-100">
                Endless payment chasing
              </p>
              <p className="text-xs text-slate-300/90">
                You send DMs, check screenshots, and cross-check bank transfers
                at the end of every month.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-100">
                Manual removals & invites
              </p>
              <p className="text-xs text-slate-300/90">
                Removing unpaid members and adding new ones by hand is slow,
                awkward, and easy to forget.
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-100">
                Lost revenue & burnout
              </p>
              <p className="text-xs text-slate-300/90">
                People stay for free, good customers churn, and you end up
                spending more time on admin than on content.
              </p>
            </div>
          </div>
          <p className="mt-5 text-xs text-slate-400">
            WABot turns this entire mess into an automated system that runs on
            autopilot.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="border-b border-white/10 bg-slate-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="max-w-2xl text-center sm:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">
            How it works
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            A 4-step flow built for busy group owners.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            From connecting WhatsApp to removing unpaid members, WABot handles
            the full lifecycle of your paid groups.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.div
              key={step.title}
              variants={cardVariants}
              className="group rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 shadow-[0_18px_60px_rgba(15,23,42,0.85)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-xs font-semibold text-emerald-300">
                  {step.icon}
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Step
                </p>
              </div>
              <h3 className="mt-3 text-sm font-semibold text-slate-50">
                {step.title}
              </h3>
              <p className="mt-2 text-xs text-slate-300">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ feature }: { feature: Feature }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="group flex flex-col rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200 shadow-[0_18px_60px_rgba(15,23,42,0.85)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-emerald-400/60 hover:bg-white/10"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-50">{feature.title}</p>
        {feature.badge && (
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-emerald-200">
            {feature.badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-xs text-slate-300">{feature.description}</p>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section
      id="features"
      className="border-b border-white/10 bg-slate-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="max-w-2xl text-center sm:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">
            Features
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Everything you need to run paid WhatsApp groups on autopilot.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            From payments to removals, WABot is designed for trading signal
            providers, coaches, course creators, and community builders.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const PricingCard = ({ plan }: { plan: PricingPlan }) => {
  return (
    <motion.div
      variants={cardVariants}
      className={`flex flex-col rounded-3xl border bg-white/5 p-6 text-sm text-slate-200 shadow-[0_22px_70px_rgba(15,23,42,0.9)] backdrop-blur-xl transition hover:-translate-y-1 ${
        plan.highlighted
          ? "border-emerald-400/60 bg-gradient-to-b from-emerald-500/20 via-slate-950 to-slate-950"
          : "border-white/10"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {plan.name}
          </p>
          <p className="mt-1 text-sm font-medium text-slate-100">
            {plan.description}
          </p>
        </div>
        {plan.highlighted && (
          <span className="rounded-full bg-emerald-400/90 px-2 py-0.5 text-[10px] font-semibold text-slate-950">
            Most popular
          </span>
        )}
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <p className="text-3xl font-semibold text-slate-50">{plan.price}</p>
        <p className="text-xs text-slate-400">/month</p>
      </div>
      <p className="mt-1 text-xs text-slate-300">{plan.groups}</p>

      <ul className="mt-4 space-y-2 text-xs text-slate-200">
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Automated member removal
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Unlimited members per group
        </li>
        <li className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Payment reminders & grace periods
        </li>
        {plan.highlighted && (
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Priority WhatsApp support
          </li>
        )}
      </ul>

      <button
        onClick={() => scrollToSection("cta")}
        className={`mt-6 inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition ${
          plan.highlighted
            ? "bg-emerald-400 text-slate-950 shadow-[0_18px_60px_rgba(16,185,129,0.85)] hover:bg-emerald-300"
            : "border border-white/15 bg-slate-950/60 text-slate-50 hover:border-emerald-400/60 hover:bg-slate-900"
        }`}
      >
        Start with {plan.name}
      </button>
    </motion.div>
  );
};

const Pricing = () => {
  return (
    <section
      id="pricing"
      className="border-b border-white/10 bg-slate-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="max-w-2xl text-center sm:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">
            Pricing
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Simple pricing that scales with your paid groups.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Start with your first group, then upgrade as your community grows.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid gap-5 lg:grid-cols-[1.05fr,1.15fr]"
        >
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = useCallback(
    (idx: number) => {
      setOpenIndex((current) => (current === idx ? null : idx));
    },
    [setOpenIndex],
  );

  return (
    <section
      id="faq"
      className="border-b border-white/10 bg-slate-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="max-w-2xl text-center sm:text-left"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/90">
            FAQ
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Answers to common questions.
          </h2>
          <p className="mt-3 text-sm text-slate-300 sm:text-base">
            Everything you need to know about running your paid WhatsApp group
            with WABot.
          </p>
        </motion.div>

        <div className="mt-8 space-y-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={item.question}
                initial={false}
                animate={{
                  backgroundColor: isOpen ? "rgba(15,23,42,0.9)" : "rgba(15,23,42,0.7)",
                }}
                className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/80 backdrop-blur-xl"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left text-sm text-slate-100 sm:px-5 sm:py-4"
                >
                  <span>{item.question}</span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 text-xs text-slate-200">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-white/10 px-4 py-3 text-xs text-slate-300 sm:px-5 sm:py-4">
                    {item.answer}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const CTA = () => {
  return (
    <section
      id="cta"
      className="border-b border-white/10 bg-gradient-to-b from-slate-950 to-slate-950 py-16"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          {...fadeInUp}
          className="relative overflow-hidden rounded-3xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 via-slate-950 to-slate-950 px-6 py-10 shadow-[0_22px_80px_rgba(15,23,42,0.92)] backdrop-blur-2xl sm:px-10"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-48 w-48 rounded-full bg-emerald-400/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-10 bottom-0 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl" />

          <h2 className="relative text-balance text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
            Start Monetizing Your WhatsApp Group Today
          </h2>
          <p className="relative mt-3 text-sm text-slate-200 sm:text-base">
            Set up WABot in under 10 minutes and turn your WhatsApp group into a
            predictable, automated subscription business.
          </p>
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection("pricing")}
              className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_18px_60px_rgba(16,185,129,0.85)] transition hover:bg-emerald-300 active:scale-[0.98]"
            >
              Start Free
            </button>
            <p className="text-xs text-emerald-100">
              No code, no technical setup · Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 pb-8 pt-8 text-xs text-slate-400 sm:text-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-emerald-500">
            <span className="text-sm font-semibold text-slate-950">W</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100">WABot</p>
            <p className="text-[11px] text-slate-400">
              Automated billing for WhatsApp communities.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-xs">
          <a href="#features" className="transition hover:text-emerald-300">
            Product
          </a>
          <a href="#" className="transition hover:text-emerald-300">
            Docs
          </a>
          <a href="#" className="transition hover:text-emerald-300">
            Privacy
          </a>
          <a href="#" className="transition hover:text-emerald-300">
            Terms
          </a>
          <a
            href="#"
            className="transition hover:text-emerald-300"
            aria-label="WABot on Twitter"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />
      <main className="font-sans">
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

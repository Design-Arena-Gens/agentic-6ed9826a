"use client";

import { useEffect, useMemo, useState } from "react";
import {
  FiMoon,
  FiSun,
  FiAward,
  FiUserCheck,
  FiUser,
  FiTarget,
  FiBarChart2,
  FiTrendingUp,
  FiClock,
  FiSettings,
  FiBookOpen,
  FiZap,
  FiEdit,
} from "react-icons/fi";
import { PiExamDuotone } from "react-icons/pi";

type ThemeMode = "light" | "dark";
type UserMode = "guest" | "registered";

const getInitialTheme = (): ThemeMode => {
  if (typeof window === "undefined") {
    return "light";
  }
  const stored = window.localStorage.getItem("test-theme");
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
};

const testTypes = [
  {
    id: "chapter",
    label: "Chapter-wise",
    description: "Digest tricky NCERT concepts quickly.",
    icon: FiBookOpen,
  },
  {
    id: "topic",
    label: "Topic-wise",
    description: "Micro practice sprints tailored to your weaknesses.",
    icon: FiTarget,
  },
  {
    id: "pyq",
    label: "PYQs",
    description: "Solve the last 10 years in an adaptive order.",
    icon: PiExamDuotone,
  },
  {
    id: "mock",
    label: "Full Mock",
    description: "Simulate the NEET pressure with precision timers.",
    icon: FiClock,
  },
];

const recommendationPills = [
  { label: "Topper Curated Tests", accent: "bg-[color:var(--accent-soft)] text-[color:var(--accent-strong)]" },
  { label: "Bio Diagrams Drill", accent: "bg-[rgba(22,163,74,0.12)] text-[color:var(--success)]" },
  { label: "Physics Speed Boost", accent: "bg-[rgba(250,204,21,0.12)] text-[color:var(--warning)]" },
];

const analyticsStats = [
  { label: "Accuracy", value: "92%", accent: "bg-[rgba(37,99,235,0.14)] text-[color:var(--accent-strong)]" },
  { label: "Speed", value: "48 Q/hr", accent: "bg-[rgba(16,185,129,0.14)] text-[color:var(--success)]" },
  { label: "Focus", value: "78 min", accent: "bg-[rgba(249,115,22,0.14)] text-[color:var(--warning)]" },
];

const weakTopics = [
  { label: "Human Physiology", percent: 62 },
  { label: "Organic Chemistry", percent: 54 },
  { label: "Electrostatics", percent: 48 },
];

export default function Home() {
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [userMode, setUserMode] = useState<UserMode>("registered");

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    window.localStorage.setItem("test-theme", theme);
  }, [theme]);

  const guestLimitations = useMemo(
    () => ({
      mockTests: userMode === "guest" ? "Locked - unlock via free signup" : "Unlimited mocks with adaptive feedback",
      analytics: userMode === "guest" ? "Summary only" : "Per-topic mastery with precision charts",
      customTests: userMode === "guest" ? "Preset quick drills" : "Build custom tests with AI assistance",
    }),
    [userMode],
  );

  return (
    <main className="relative flex min-h-screen justify-center bg-[color:var(--background)] px-4 pb-16 pt-12 transition-colors md:px-6">
      <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top,var(--accent-soft),transparent_65%)] blur-3xl opacity-80" />
      <section className="relative z-10 flex w-full max-w-[420px] flex-col gap-6 rounded-[28px] bg-[color:var(--background)] pb-12 transition-colors">
        <header className="rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)] transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-[color:var(--muted)]">Premium NEET prep</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[color:var(--foreground)]">
                Test - Intelligent Practice That Adapts to You
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
              className="ml-4 flex items-center gap-2 rounded-full bg-[color:var(--card-muted)] px-3 py-2 text-sm font-medium text-[color:var(--foreground)] shadow-sm transition hover:scale-[1.02]"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <FiMoon className="text-lg" /> : <FiSun className="text-lg" />}
              <span className="hidden sm:inline">{theme === "light" ? "Night mode" : "Day mode"}</span>
            </button>
          </div>
          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-[color:var(--accent-soft)] p-4 text-sm text-[color:var(--accent-strong)]">
            <FiZap className="text-lg" />
            <p>
              Personalised NEET mastery journeys crafted with our adaptive engine. Toggle modes to preview guest vs registered
              access in the live UI below.
            </p>
          </div>
        </header>

        <div className="flex items-center justify-between rounded-[24px] bg-[color:var(--card-surface)] p-4 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[color:var(--card-muted)] text-xl text-[color:var(--accent-strong)] transition-colors">
              <FiUserCheck />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Access mode</p>
              <p className="mt-1 text-base font-semibold text-[color:var(--foreground)]">
                {userMode === "guest" ? "Guest Learner" : "Registered Achiever"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-[color:var(--card-muted)] p-1 text-sm">
            <button
              type="button"
              onClick={() => setUserMode("guest")}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 font-medium transition ${
                userMode === "guest"
                  ? "bg-[color:var(--accent)] text-white shadow"
                  : "text-[color:var(--muted)]"
              }`}
            >
              <FiUser className="text-base" />
              Guest
            </button>
            <button
              type="button"
              onClick={() => setUserMode("registered")}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 font-medium transition ${
                userMode === "registered"
                  ? "bg-[color:var(--accent)] text-white shadow"
                  : "text-[color:var(--muted)]"
              }`}
            >
              <FiUserCheck className="text-base" />
              Registered
            </button>
          </div>
        </div>

        <section className="space-y-6 rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)] transition-all">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Home Dashboard</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">Fresh recommendations tuned for today&apos;s NEET prep sprint.</p>
            </div>
            <span className="rounded-full bg-[color:var(--accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[color:var(--accent-strong)]">
              Live
            </span>
          </div>
          <div className="flex items-center gap-4 rounded-2xl bg-[color:var(--card-muted)] p-4">
            <div className="relative h-24 w-24 shrink-0">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(var(--accent) 0deg, var(--accent) 280deg, rgba(100,116,139,0.18) 280deg 360deg)",
                }}
              />
              <div className="absolute inset-2 rounded-full bg-[color:var(--card-surface)] shadow-inner flex flex-col items-center justify-center">
                <span className="text-xs font-medium uppercase tracking-widest text-[color:var(--muted)]">Target</span>
                <span className="mt-1 text-xl font-semibold text-[color:var(--foreground)]">680+</span>
              </div>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[color:var(--muted)]">Week 12 | Elite Track</span>
                <span className="flex items-center gap-1 rounded-full bg-[rgba(22,163,74,0.14)] px-2 py-1 text-xs font-semibold text-[color:var(--success)]">
                  <FiTrendingUp />
                  +14%
                </span>
              </div>
              <p className="text-sm text-[color:var(--foreground)]">
                Continue the{" "}
                <span className="font-semibold">&ldquo;Thermodynamics Quick Revision&rdquo;</span> and finish one
                accelerated biology drill to stay ahead.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {recommendationPills.map((chip) => (
              <span
                key={chip.label}
                className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-widest ${chip.accent}`}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Test Selection</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">Choose the focus style that suits your study sprint.</p>
            </div>
            <button className="flex items-center gap-2 rounded-full bg-[color:var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:translate-y-[-1px]">
              <FiEdit className="text-base" />
              Customise
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {testTypes.map((test) => {
              const Icon = test.icon;
              return (
                <div
                  key={test.id}
                  className="flex items-start gap-3 rounded-2xl border border-transparent bg-[color:var(--card-muted)] p-4 transition hover:border-[color:var(--accent)] hover:bg-[color:var(--card-surface)]"
                >
                  <span className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--card-surface)] text-lg text-[color:var(--accent-strong)] shadow-sm">
                    <Icon />
                  </span>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between">
                      <p className="text-base font-semibold text-[color:var(--foreground)]">{test.label}</p>
                      {test.id === "mock" && (
                        <span className="rounded-full bg-[rgba(239,68,68,0.12)] px-2 py-1 text-xs font-semibold uppercase tracking-widest text-[color:var(--danger)]">
                          {guestLimitations.mockTests}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-[color:var(--muted)]">{test.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4 rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Timer-enabled Test</h2>
            <div className="flex items-center gap-2 rounded-full bg-[color:var(--card-muted)] px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-[color:var(--muted)]">
              <FiClock className="text-sm" />
              45:00
            </div>
          </div>
          <article className="space-y-4 rounded-2xl bg-[color:var(--card-muted)] p-4">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">
              <span>Biology | Human Physiology</span>
              <span>Q 12 / 180</span>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--card-surface)]">
              <div className="h-40 bg-[color:var(--card-muted)]">
                <div className="grid h-full place-items-center text-sm text-[color:var(--muted)]">
                  Image diagram placeholder
                </div>
              </div>
              <div className="space-y-3 p-4">
                <p className="text-sm font-medium text-[color:var(--foreground)]">
                  Observe the given respiratory system diagram. Identify the region where gas exchange is maximum and state the
                  reason.
                </p>
                <div className="space-y-2">
                  {["Bronchioles due to cilia presence", "Alveoli due to thin membrane & vascularity", "Trachea due to cartilage rings", "Pharynx due to moisture retention"].map((option, index) => (
                    <label
                      key={option}
                      className="flex cursor-pointer items-center gap-3 rounded-xl border border-transparent bg-[color:var(--card-muted)] px-3 py-3 text-sm text-[color:var(--foreground)] transition hover:border-[color:var(--accent)] hover:bg-[color:var(--card-surface)]"
                    >
                      <input
                        type="radio"
                        name="timer-question"
                        className="h-4 w-4 rounded-full border-2 border-[color:var(--muted)] text-[color:var(--accent)] accent-current focus:outline-none"
                        defaultChecked={index === 1}
                        readOnly
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <button className="rounded-full border border-[color:var(--border-subtle)] px-4 py-2 text-sm font-semibold text-[color:var(--muted)] transition hover:bg-[color:var(--card-muted)]">
                Previous
              </button>
              <button className="flex-1 rounded-full bg-[color:var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:translate-y-[-1px]">
                Mark & Next
              </button>
              <button className="rounded-full border border-[rgba(239,68,68,0.35)] px-4 py-2 text-sm font-semibold text-[color:var(--danger)] transition hover:bg-[rgba(239,68,68,0.08)]">
                Submit
              </button>
            </div>
          </article>
        </section>

        <section className="space-y-5 rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Results & Analytics</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">
                Deep insights designed to highlight what to revise next.
              </p>
            </div>
            <span className="rounded-full bg-[rgba(96,165,250,0.18)] px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[color:var(--accent-strong)]">
              {guestLimitations.analytics}
            </span>
          </div>
          <div className="grid gap-4 rounded-2xl bg-[color:var(--card-muted)] p-4">
            <div className="grid grid-cols-3 gap-3">
              {analyticsStats.map((stat) => (
                <div key={stat.label} className={`flex flex-col items-center rounded-2xl px-2 py-3 ${stat.accent}`}>
                  <p className="text-xs font-medium uppercase tracking-widest">{stat.label}</p>
                  <p className="mt-2 text-lg font-semibold">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--card-surface)] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-[color:var(--foreground)]">
                  <FiBarChart2 className="text-base text-[color:var(--accent-strong)]" />
                  Accuracy by subject
                </div>
                <span className="text-xs font-medium text-[color:var(--muted)]">Last 10 sessions</span>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { subject: "Biology", percent: 94, color: "bg-[linear-gradient(90deg,var(--accent)0%,var(--accent)94%,rgba(100,116,139,0.12)94%)]" },
                  { subject: "Physics", percent: 86, color: "bg-[linear-gradient(90deg,var(--success)0%,var(--success)86%,rgba(100,116,139,0.12)86%)]" },
                  { subject: "Chemistry", percent: 89, color: "bg-[linear-gradient(90deg,var(--warning)0%,var(--warning)89%,rgba(100,116,139,0.12)89%)]" },
                ].map((item) => (
                  <div key={item.subject}>
                    <div className="flex items-center justify-between text-xs font-medium text-[color:var(--muted)]">
                      <span>{item.subject}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className={`mt-2 h-2.5 rounded-full ${item.color}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Weak topics highlight</p>
            <div className="space-y-3">
              {weakTopics.map((topic) => (
                <div
                  key={topic.label}
                  className="flex items-center justify-between rounded-2xl bg-[color:var(--card-muted)] px-4 py-3 text-sm text-[color:var(--foreground)] transition hover:bg-[color:var(--card-surface)]"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[rgba(96,165,250,0.18)] text-base text-[color:var(--accent-strong)]">
                      <FiTarget />
                    </span>
                    <span>{topic.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[color:var(--warning)]">{topic.percent}% accuracy</span>
                    <button className="rounded-full border border-[color:var(--accent)] px-3 py-1 text-xs font-medium text-[color:var(--accent-strong)] transition hover:bg-[color:var(--accent-soft)]">
                      Revise
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-[24px] bg-[color:var(--card-surface)] p-6 shadow-[var(--shadow-soft)] ring-1 ring-[color:var(--border-subtle)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[color:var(--foreground)]">Profile & Settings</h2>
              <p className="mt-1 text-sm text-[color:var(--muted)]">Control your learning rhythm and aesthetic preferences.</p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--card-muted)] text-lg text-[color:var(--accent-strong)]">
              <FiSettings />
            </span>
          </div>
          <div className="space-y-4 rounded-2xl bg-[color:var(--card-muted)] p-4">
            <div className="flex items-center justify-between rounded-2xl bg-[color:var(--card-surface)] p-4">
              <div>
                <p className="text-sm font-semibold text-[color:var(--foreground)]">Profile completeness</p>
                <p className="mt-1 text-xs text-[color:var(--muted)]">Sync your study goal to unlock AI insights.</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-[rgba(37,99,235,0.12)] px-3 py-1 text-xs font-semibold text-[color:var(--accent-strong)]">
                <FiAward />
                86%
              </div>
            </div>
            <div className="space-y-3 text-sm text-[color:var(--foreground)]">
              <div className="flex items-center justify-between rounded-xl bg-[color:var(--card-surface)] px-4 py-3">
                <div>
                  <p className="font-semibold">Theme preference</p>
                  <p className="text-xs text-[color:var(--muted)]">Light / Dark with adaptive reading contrast</p>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-[color:var(--card-muted)] px-3 py-1 text-xs font-semibold text-[color:var(--muted)]">
                  <FiSun />
                  /
                  <FiMoon />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[color:var(--card-surface)] px-4 py-3">
                <div>
                  <p className="font-semibold">Focus reminders</p>
                  <p className="text-xs text-[color:var(--muted)]">Smart nudges every 40 minutes</p>
                </div>
                <label className="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-[color:var(--accent-soft)] transition">
                  <input type="checkbox" defaultChecked className="peer sr-only" readOnly />
                  <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-[color:var(--accent)] transition-transform peer-checked:translate-x-5" />
                </label>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[color:var(--card-surface)] px-4 py-3">
                <div>
                  <p className="font-semibold">Goal cadence</p>
                  <p className="text-xs text-[color:var(--muted)]">{guestLimitations.customTests}</p>
                </div>
                <button className="rounded-full border border-[color:var(--accent)] px-3 py-1 text-xs font-semibold text-[color:var(--accent-strong)] transition hover:bg-[color:var(--accent-soft)]">
                  Adjust
                </button>
              </div>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}

"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import { formatDate } from "@/lib/constants";
import { JawahirEmblem } from "./GeometricMark";

interface NavNotification {
  id: string;
  title: string;
  category: string;
  publishedAt: string;
}

export interface NavbarBranding {
  siteName: string;
  siteNameArabic: string;
  brandPrimary: string;
  brandAccent: string;
  brandHighlight: string;
  logoUrl: string | null;
  navLinks: Array<{ label: string; href: string }>;
}

const DEFAULT_LINKS = [
  { label: "Syllabus", href: "/hub" },
  { label: "Read Book", href: "/read" },
  { label: "Practice", href: "/practice" },
  { label: "AI Tutor", href: "/assistant" },
  { label: "Exams", href: "/exams" },
];

export function Navbar({
  user,
  notifications = [],
  branding,
}: {
  user: SessionUser | null;
  notifications?: NavNotification[];
  branding?: NavbarBranding;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const siteName = branding?.siteName || "JAWAHIR";
  const siteNameArabic = branding?.siteNameArabic || "جواهر";
  const brandPrimary = branding?.brandPrimary || "#167A76";
  const brandAccent = branding?.brandAccent || "#E64E24";
  const brandHighlight = branding?.brandHighlight || "#F3B91A";
  const logoUrl = branding?.logoUrl || null;
  const dynamicLinks =
    branding?.navLinks && branding.navLinks.length > 0
      ? branding.navLinks
      : DEFAULT_LINKS;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof document === "undefined") return "light";
    try {
      return (
        (localStorage.getItem("jawahir-theme") as "light" | "dark") ||
        (document.documentElement.classList.contains("dark") ? "dark" : "light")
      );
    } catch {
      return "light";
    }
  });

  const bellRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("jawahir-theme", theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (bellRef.current && !bellRef.current.contains(e.target as Node))
        setBellOpen(false);
      if (userRef.current && !userRef.current.contains(e.target as Node))
        setUserOpen(false);
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUserOpen(false);
      setMobileOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-line shadow-[0_1px_8px_rgba(15,84,81,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoUrl || "/images/jawahir-logo.png"}
              alt={`${siteName} logo`}
              className="w-9 h-9 rounded-xl object-contain bg-white border border-line p-0.5 shrink-0"
            />
            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-xl font-bold tracking-[0.09em] text-heading">
                  {siteName}
                </span>
                <span
                  className="font-arabic text-lg font-bold leading-none"
                  style={{ color: brandPrimary }}
                  lang="ar"
                  dir="rtl"
                >
                  {siteNameArabic}
                </span>
              </div>
              <span
                className="text-[9.5px] font-semibold tracking-[0.22em] uppercase mt-0.5"
                style={{ color: brandAccent }}
              >
                Towards Certainty
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden xl:flex items-center gap-1"
            aria-label="Primary navigation"
          >
            {dynamicLinks.slice(0, 5).map((item) => {
              const active =
                isActive(item.href) ||
                (item.href === "/hub" && pathname.startsWith("/learn"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-accent-soft text-accent-deep font-semibold"
                      : "text-body hover:text-heading hover:bg-surface-alt"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden xl:flex items-center gap-1.5 shrink-0">
            {/* Theme toggle */}
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              className="p-2 rounded-full text-body hover:bg-surface-alt hover:text-heading transition-colors cursor-pointer"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              title={theme === "light" ? "Dark mode" : "Light mode"}
            >
              {theme === "light" ? (
                <Moon className="w-4.5 h-4.5" />
              ) : (
                <Sun className="w-4.5 h-4.5" style={{ color: brandHighlight }} />
              )}
            </button>

            {/* Notifications */}
            <div className="relative" ref={bellRef}>
              <button
                type="button"
                onClick={() => setBellOpen((v) => !v)}
                className="relative p-2 rounded-full text-body hover:bg-surface-alt hover:text-heading transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4.5 h-4.5" />
                {notifications.length > 0 && (
                  <span className="w-2 h-2 rounded-full absolute top-1.5 right-1.5" style={{ backgroundColor: brandAccent }} />
                )}
              </button>
              {bellOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl bg-surface border border-line shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-2.5 bg-surface-alt border-b border-line flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent-deep">
                      Latest Notices
                    </span>
                    <Link
                      href="/dashboard#announcements"
                      onClick={() => setBellOpen(false)}
                      className="text-xs font-semibold hover:underline"
                      style={{ color: brandAccent }}
                    >
                      View all
                    </Link>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="px-4 py-6 text-xs text-muted text-center">
                      No announcements published yet.
                    </p>
                  ) : (
                    <div className="divide-y divide-line max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <Link
                          key={n.id}
                          href="/dashboard#announcements"
                          onClick={() => setBellOpen(false)}
                          className="block px-4 py-3 hover:bg-surface-alt/70 transition-colors"
                        >
                          <p className="text-[10px] font-bold uppercase tracking-wider text-accent">
                            {n.category} · {formatDate(n.publishedAt)}
                          </p>
                          <p className="text-xs font-semibold text-heading mt-0.5 line-clamp-2">
                            {n.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {user && (
              <div className="relative" ref={userRef}>
                <button
                  type="button"
                  onClick={() => setUserOpen((v) => !v)}
                  className="flex items-center gap-2 pl-2.5 pr-3 py-1.5 rounded-full bg-surface-alt hover:bg-accent-soft border border-line text-sm transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEF8E1] text-[#8A6100] border border-[#F3B91A]/50 dark:bg-[#3a2f08] dark:text-[#F3B91A] dark:border-[#F3B91A]/30">
                    <Sparkles className="w-3 h-3" />
                    {user.xpPoints} XP
                  </span>
                  <span className="max-w-[110px] truncate font-medium text-heading">
                    {user.fullName.split(" ")[0]}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-muted" />
                </button>
                {userOpen && (
                  <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-surface text-heading border border-line shadow-xl py-2 z-50">
                    <div className="px-4 py-2 border-b border-line">
                      <p className="text-sm font-semibold truncate">{user.fullName}</p>
                      <p className="text-xs text-muted font-mono">
                        {user.username ?? user.rollNumber ?? ""}
                      </p>
                      {user.email && (
                        <p className="text-[11px] text-muted truncate">{user.email}</p>
                      )}
                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ backgroundColor: brandPrimary }}
                        >
                          {user.role}
                        </span>
                      </div>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface-alt"
                    >
                      <LayoutDashboard className="w-4 h-4 text-accent" />
                      My Dashboard
                    </Link>
                    <Link
                      href="/profile"
                      onClick={() => setUserOpen(false)}
                      className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-surface-alt"
                    >
                      <User className="w-4 h-4 text-accent" />
                      Profile
                    </Link>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setUserOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-sm hover:bg-accent-soft text-accent-deep"
                      >
                        <Shield className="w-4 h-4" />
                        Admin Portal
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={loggingOut}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border-t border-line mt-1 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      {loggingOut ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile toggle */}
          <div className="flex xl:hidden items-center gap-1">
            <button
              type="button"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              className="p-2 rounded-full text-body hover:bg-surface-alt transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-4.5 h-4.5" /> : <Sun className="w-4.5 h-4.5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="p-2 rounded-xl text-accent-deep hover:bg-surface-alt"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-surface border-t border-line px-4 py-4 space-y-2 shadow-lg">
          <div className="grid grid-cols-2 gap-1.5">
            {dynamicLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2.5 rounded-xl text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-accent-soft text-accent-deep font-semibold"
                    : "bg-surface-alt text-heading"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/library"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-medium bg-surface-alt text-heading"
            >
              Library
            </Link>
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-sm font-medium bg-surface-alt text-heading"
            >
              Gallery
            </Link>
          </div>

          <div className="pt-3 border-t border-line space-y-2">
            <div className="flex items-center justify-between text-xs text-muted px-1">
              <span>
                <strong className="text-heading">{user?.fullName ?? "Guest"}</strong>
                {user ? ` (${user.role})` : ""}
              </span>
              {user && (
                <span className="font-bold text-[#8A6100] dark:text-[#F3B91A]">
                  {user.xpPoints} XP
                </span>
              )}
            </div>
            <div className="flex gap-2">
              <Link
                href={user ? "/dashboard" : "/login"}
                onClick={() => setMobileOpen(false)}
                className="j-btn-outline flex-1 text-xs py-2"
              >
                {user ? "My Dashboard" : "Sign In"}
              </Link>
            </div>
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full py-2 rounded-xl text-xs font-semibold text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40"
              >
                Sign Out
              </button>
            )}
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-xs font-semibold bg-accent-soft text-accent-deep border border-accent/30"
              >
                <Shield className="w-3.5 h-3.5" />
                Admin Portal
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

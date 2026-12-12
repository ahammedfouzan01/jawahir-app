import React from "react";
import Link from "next/link";
import { Shield, ShieldCheck } from "lucide-react";
import { JawahirEmblem } from "./GeometricMark";

export function Footer({
  academicNotice,
  festEdition,
  siteName,
  siteNameArabic,
  logoFileId,
  footerContact,
  footerNoticeTitle,
  isAdmin,
}: {
  academicNotice: string;
  festEdition: string;
  siteName?: string;
  siteNameArabic?: string;
  logoFileId?: string | null;
  footerContact?: string;
  footerNoticeTitle?: string;
  isAdmin?: boolean;
}) {
  const name = siteName || "JAWAHIR";
  const nameAr = siteNameArabic || "جواهر";
  return (
    <footer className="bg-[#0D4A47] text-[#F0F6F6] islamic-pattern-teal mt-16 border-t border-[#74B4B1]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Notice */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoFileId ? `/api/files/${logoFileId}` : "/images/jawahir-logo.png"}
                alt={`${name} logo`}
                className="w-12 h-12 rounded-xl object-contain bg-white/90 p-1"
              />
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-2xl font-bold tracking-[0.1em] text-white">
                    {name}
                  </span>
                  <span
                    className="font-arabic text-2xl text-[#CCFBF1]"
                    lang="ar"
                    dir="rtl"
                  >
                    {nameAr}
                  </span>
                </div>
                <p className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#F3B91A] mt-0.5">
                  Towards Certainty
                </p>
              </div>
            </div>
            <p className="text-sm text-[#E6F4F3]/85 max-w-md leading-relaxed">
              {festEdition}
            </p>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5 text-xs text-[#E6F4F3]/90 leading-relaxed flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#F3B91A] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#F3B91A] block mb-0.5 uppercase tracking-wider text-[10px]">
                  {footerNoticeTitle || "Academic & Syllabus Integrity"}
                </span>
                {academicNotice}
              </div>
            </div>
          </div>

          {/* Learning Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#CCFBF1]">
              Learning
            </h3>
            <ul className="space-y-2 text-sm text-[#E6F4F3]/85">
              <li>
                <Link href="/hub" className="hover:text-white transition-colors">
                  Textbook & Syllabus
                </Link>
              </li>
              <li>
                <Link href="/practice" className="hover:text-white transition-colors">
                  Practice Lab
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-white transition-colors">
                  AI Aqeedah Tutor
                </Link>
              </li>
              <li>
                <Link href="/exams" className="hover:text-white transition-colors">
                  Quizzes & Exams
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition-colors">
                  Student Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Fest Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#CCFBF1]">
              Fest Portal
            </h3>
            <ul className="space-y-2 text-sm text-[#E6F4F3]/85">
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Gallery & Media
                </Link>
              </li>
              <li>
                <Link href="/library" className="hover:text-white transition-colors">
                  Digital Library
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-white transition-colors">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#E6F4F3]/75">
          <p>
            © {new Date().getFullYear()} JAWAHIR –{" "}
            <span className="font-arabic text-sm" lang="ar">
              جواهر
            </span>{" "}
            · Prescribed Syllabus:{" "}
            <span className="font-arabic" lang="ar">
              الجواهر الكلامية — الشيخ طاهر الجزائري
            </span>
          </p>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/register" className="hover:text-white transition-colors">
              Register
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-white/25 text-[11px] font-semibold text-[#CCFBF1] hover:text-white hover:border-white/50 transition-colors"
              >
                <Shield className="w-3 h-3" />
                Admin Portal
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}

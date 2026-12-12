import type { Metadata } from "next";
import type { ReactNode } from "react";
import {
  Amiri,
  Inter,
  Noto_Sans_Malayalam,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { getCurrentUser } from "@/lib/auth";
import { getFestSettingsMap, getPublicAnnouncements } from "@/lib/queries";
import { DEFAULT_FEST_SETTINGS, parseNavLinks } from "@/lib/constants";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JAWAHIR – جواهر | Aqeedah Learning & Official Academic Fest Platform",
  description:
    "TOWARDS CERTAINTY — Interactive educational platform for الجواهر الكلامية (الشيخ طاهر الجزائري) with Arabic text, Malayalam explanations, concept maps, practice lab, AI tutor, student dashboard, and live house competitions.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [user, settings, recentNotices] = await Promise.all([
    getCurrentUser().catch(() => null),
    getFestSettingsMap().catch(() => DEFAULT_FEST_SETTINGS),
    getPublicAnnouncements(5).catch(() => []),
  ]);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} ${amiri.variable} ${notoMalayalam.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('jawahir-theme')||'light';var d=t==='dark';document.documentElement.classList.toggle('dark',d);document.documentElement.setAttribute('data-theme',t);}catch(e){}})();",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F0F6F6] text-[#0F2928] antialiased selection:bg-[#74B4B1]/35 selection:text-[#0F2928]">
        <Navbar
          user={user}
          notifications={recentNotices.map((n) => ({
            id: n.id,
            title: n.title,
            category: n.category,
            publishedAt: n.publishedAt.toISOString(),
          }))}
          branding={{
            siteName: settings.site_name,
            siteNameArabic: settings.site_name_arabic,
            brandPrimary: settings.brand_primary,
            brandAccent: settings.brand_accent,
            brandHighlight: settings.brand_highlight,
            logoUrl: settings.logo_file_id
              ? `/api/files/${settings.logo_file_id}`
              : null,
            navLinks: parseNavLinks(settings.nav_links),
          }}
        />
        <main className="flex-1">{children}</main>
        <Footer
          academicNotice={settings.academic_notice}
          festEdition={settings.fest_edition}
          siteName={settings.site_name}
          siteNameArabic={settings.site_name_arabic}
          logoFileId={settings.logo_file_id || null}
          footerContact={settings.footer_contact}
          footerNoticeTitle={settings.footer_notice_title}
          isAdmin={user?.role === "ADMIN"}
        />
      </body>
    </html>
  );
}

import appIcon from "@/public/app-icon.png";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Launch the Ship home">
          <Image
            className="brand-icon"
            src={appIcon}
            alt=""
            width={52}
            height={52}
            priority
          />
          <span>
            <strong>Launch the Ship</strong>
            <small>Mission support</small>
          </span>
        </Link>
        <nav aria-label="Primary navigation">
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </header>

      <main id="main-content" className="site-main">
        {children}
      </main>

      <footer className="site-footer">
        <p>© 2026 YuanJie Rong</p>
        <div>
          <Link href="/support">Support</Link>
          <Link href="/privacy">Privacy</Link>
          <a href="mailto:yuanjierong02@gmail.com">Email</a>
        </div>
      </footer>
    </div>
  );
}

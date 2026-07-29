import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "./components/SiteShell";

export const metadata: Metadata = {
  title: {
    absolute: "Launch the Ship — Support & Privacy",
  },
  description:
    "Official support resources and privacy information for Launch the Ship.",
};

export default function Home() {
  return (
    <SiteShell>
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Mission control online</p>
          <h1 id="home-title">Clear the runway. Launch the ship.</h1>
          <p className="hero-lead">
            Official support and privacy resources for the sliding-block space
            puzzle.
          </p>
          <div className="actions">
            <Link className="button button-primary" href="/support">
              Get support
            </Link>
            <Link className="button button-secondary" href="/privacy">
              Read privacy policy
            </Link>
          </div>
        </div>
        <div className="launch-display" aria-hidden="true">
          <div className="launch-track">
            <span className="track-arrow">▲</span>
            <span className="track-arrow">▲</span>
            <span className="track-arrow">▲</span>
          </div>
          <div className="cargo cargo-purple" />
          <div className="cargo cargo-red" />
          <div className="cargo cargo-blue" />
          <div className="cargo cargo-orange" />
          <div className="ship-mark">LTS</div>
        </div>
      </section>

      <section className="section-grid" aria-label="Support and privacy">
        <article className="mission-card">
          <span className="card-number">01</span>
          <p className="eyebrow">Support bay</p>
          <h2>Need help with a launch?</h2>
          <p>
            Find gameplay guidance, ad and hint troubleshooting, progress
            information, and a direct contact route.
          </p>
          <Link className="text-link" href="/support">
            Open support <span aria-hidden="true">→</span>
          </Link>
        </article>

        <article className="mission-card">
          <span className="card-number">02</span>
          <p className="eyebrow">Privacy control</p>
          <h2>Understand your data choices.</h2>
          <p>
            Review local game data, Google Mobile Ads disclosures, privacy
            controls, and contact information.
          </p>
          <Link className="text-link" href="/privacy">
            Open privacy policy <span aria-hidden="true">→</span>
          </Link>
        </article>
      </section>
    </SiteShell>
  );
}

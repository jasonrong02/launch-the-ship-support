import type { Metadata } from "next";
import { SiteShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Support",
  description: "Official support for Launch the Ship.",
};

const supportEmail = "yuanjierong02@gmail.com";

export default function SupportPage() {
  return (
    <SiteShell>
      <section className="page-hero">
        <p className="eyebrow">Support bay · Status online</p>
        <h1>How can we help your next launch?</h1>
        <p>
          Use the quick checks below, or send a message with your device and
          level details.
        </p>
        <a
          className="button button-primary"
          href={`mailto:${supportEmail}?subject=Launch%20the%20Ship%20Support`}
        >
          Email support
        </a>
      </section>

      <section className="support-layout">
        <div>
          <p className="section-label">Quick diagnostics</p>
          <div className="faq-list">
            <details open>
              <summary>Why does an extra hint say “Ad unavailable”?</summary>
              <p>
                Every level session includes three free hints. An additional
                hint uses a rewarded ad, and ad inventory can vary by location,
                network, and time. Check your connection and try again later.
                No hint is consumed when an ad is unavailable.
              </p>
            </details>

            <details>
              <summary>How do I move a cargo block?</summary>
              <p>
                Slide each block only along its marked direction. Clear a
                continuous route through the launch gate so the ship can leave
                the bay.
              </p>
            </details>

            <details>
              <summary>Where is my progress stored?</summary>
              <p>
                Level progress, best move counts, the selected level, and
                haptics preference are stored locally on your device. The game
                does not require an account.
              </p>
            </details>

            <details>
              <summary>How do I reset my progress?</summary>
              <p>
                Open Settings in the game and use the clear-progress option.
                This resets local level progress and best move counts.
              </p>
            </details>

            <details>
              <summary>How can I change privacy choices?</summary>
              <p>
                When privacy controls are required for your region, Settings
                displays a Privacy Choices option supplied through Google User
                Messaging Platform.
              </p>
            </details>
          </div>
        </div>

        <aside className="contact-panel" aria-labelledby="contact-title">
          <p className="eyebrow">Direct channel</p>
          <h2 id="contact-title">Contact support</h2>
          <p>
            Include your iPhone model, iOS version, level number, and a short
            description of what happened.
          </p>
          <a className="email-link" href={`mailto:${supportEmail}`}>
            {supportEmail}
          </a>
          <div className="status-row">
            <span className="status-light" aria-hidden="true" />
            Support email active
          </div>
        </aside>
      </section>
    </SiteShell>
  );
}

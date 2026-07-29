import type { Metadata } from "next";
import { SiteShell } from "../components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Launch the Ship.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <article className="policy">
        <header className="page-hero policy-hero">
          <p className="eyebrow">Privacy protocol</p>
          <h1>Privacy Policy</h1>
          <p>
            This policy explains how Launch the Ship handles game data,
            advertising data, and privacy choices.
          </p>
          <p className="effective-date">Effective July 29, 2026</p>
        </header>

        <section>
          <h2>Overview</h2>
          <p>
            Launch the Ship is published by YuanJie Rong. The game does not
            require an account and does not ask you to provide a name, email
            address, password, payment information, or precise location.
          </p>
          <p>
            The game uses Google Mobile Ads to present rewarded and
            interstitial ads, and Google User Messaging Platform (UMP) to
            provide privacy choices where applicable.
          </p>
        </section>

        <section>
          <h2>Information stored on your device</h2>
          <p>
            Level progress, selected level, best move counts, and haptics
            preference are stored locally on your device. This information is
            used only to operate the game and restore your progress. Deleting
            the app removes this locally stored game information from the
            device, subject to your device backup settings.
          </p>
        </section>

        <section>
          <h2>Information processed by advertising services</h2>
          <p>
            Google Mobile Ads and UMP may process the categories below. The
            exact data available can depend on your device settings, region,
            consent choices, and whether an ad is served.
          </p>
          <div className="data-grid" role="list">
            <div role="listitem">
              <h3>Coarse location</h3>
              <p>
                Used for third-party advertising, developer advertising or
                marketing, analytics, and app functionality. May be linked to
                your device or identity; not declared as tracking data.
              </p>
            </div>
            <div role="listitem">
              <h3>Device identifiers</h3>
              <p>
                Used for third-party advertising, developer advertising or
                marketing, and analytics. May be linked to your device or
                identity and may be used for tracking.
              </p>
            </div>
            <div role="listitem">
              <h3>Product interaction</h3>
              <p>
                Used for advertising, analytics, and app functionality. May be
                linked to your device or identity; not declared as tracking
                data.
              </p>
            </div>
            <div role="listitem">
              <h3>Advertising data</h3>
              <p>
                Used for third-party advertising, developer advertising or
                marketing, and analytics. May be linked to your device or
                identity; not declared as tracking data.
              </p>
            </div>
            <div role="listitem">
              <h3>Crash data</h3>
              <p>
                Used for analytics and declared as not linked to your identity
                and not used for tracking.
              </p>
            </div>
            <div role="listitem">
              <h3>Performance data</h3>
              <p>
                Used for advertising, analytics, and app functionality.
                Declared as not linked to your identity and not used for
                tracking.
              </p>
            </div>
            <div role="listitem">
              <h3>Other diagnostic data</h3>
              <p>
                Used for advertising and analytics. Declared as not linked to
                your identity and not used for tracking.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2>Advertising and privacy choices</h2>
          <p>
            Rewarded ads are optional and provide an additional hint only
            after the reward is completed. Interstitial ads may appear at
            selected transition points. If an ad is unavailable, gameplay
            remains available.
          </p>
          <p>
            Where required, UMP provides controls to opt out of the sale or
            sharing of personal information for targeted advertising. The
            Privacy Choices entry appears in the game Settings screen when
            Google reports that it is required for your region.
          </p>
          <p>
            Learn more about how Google processes information in its{" "}
            <a
              href="https://policies.google.com/privacy"
              rel="noreferrer"
              target="_blank"
            >
              Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              rel="noreferrer"
              target="_blank"
            >
              partner technology explanation
            </a>
            .
          </p>
        </section>

        <section>
          <h2>Children</h2>
          <p>
            The game is not specifically directed to children under 13, and we
            do not knowingly collect personal information directly from
            children. If you believe a child has provided personal information
            through a support request, contact us so we can address it.
          </p>
        </section>

        <section>
          <h2>Data retention and international processing</h2>
          <p>
            We do not operate a first-party account database for the game.
            Google controls the retention and processing of data collected by
            its advertising and consent services and may process information
            in countries other than your own under its policies.
          </p>
        </section>

        <section>
          <h2>Changes to this policy</h2>
          <p>
            This policy may be updated when the game, its advertising services,
            or legal requirements change. The effective date at the top of this
            page identifies the latest published version.
          </p>
        </section>

        <section className="contact-strip">
          <div>
            <p className="eyebrow">Questions or requests</p>
            <h2>Contact the developer</h2>
          </div>
          <a href="mailto:yuanjierong02@gmail.com">
            yuanjierong02@gmail.com
          </a>
        </section>
      </article>
    </SiteShell>
  );
}

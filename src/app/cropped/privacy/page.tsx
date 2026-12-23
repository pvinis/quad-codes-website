import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Cropped",
  description: "Cropped privacy policy.",
};

const link = "underline decoration-[#ff5a36]/50 underline-offset-4 hover:decoration-[#ff5a36]";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#fbf6ef] px-6 py-10 text-[#1f1a17]">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-[#ff5a36] hover:text-[#1f1a17]">
          ← quad.codes
        </Link>

        <h1 className="mt-10 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#7a6b61]">Cropped · Last updated: 2026-12-23</p>

        <div className="mt-10 space-y-8 text-lg leading-8 text-[#4a3f38]">
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Summary</h2>
            <p>
              Cropped from the App Store doesn&apos;t collect anything about you. It has no account,
              no ads and no tracking, and it doesn&apos;t connect to any server of ours. The TestFlight
              beta counts how it&apos;s used, see below. Your screenshots and crops stay on your
              iPhone.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">
              What Cropped does on your iPhone
            </h2>
            <p>
              Cropped reads the screenshots and screen recordings you crop, finds the post in them,
              and saves the crop to your Photos. All of that runs on the phone itself, and so does any
              AI it uses, like Apple&apos;s on-device model. Your screenshots and crops are never
              uploaded.
            </p>
            <p className="mt-4">
              It keeps your settings and how many free crops you&apos;ve used this week, on the phone.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Photos access</h2>
            <p>
              With Full Access, Cropped shows your recent screenshots and recordings on its start
              screen, so you can crop a group of them in one tap. It also uses a screenshot&apos;s date
              when you choose to save the crop next to it, and it deletes screenshots only when you
              turn that on in Settings. iOS asks before anything is deleted, and deleted screenshots go
              to Recently Deleted.
            </p>
            <p className="mt-4">
              Without Full Access, Cropped still works: you choose screenshots with the iOS photo
              picker, and Cropped only sees the ones you pick. You can change this at any time in the
              iPhone&apos;s Settings › Privacy &amp; Security › Photos.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">The TestFlight beta</h2>
            <p>
              This beta counts how the app is used: opens, crops started and finished, and which
              options were on. No screenshots, no text from them, nothing that names you. The App
              Store version sends nothing.
            </p>
            <p className="mt-4">
              The counts go to PostHog, on servers in the EU, under a random number made for each
              install. We don&apos;t keep IP addresses. You can turn it off in Settings › Testing.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">The purchase</h2>
            <p>
              Cropped for life is bought through the App Store. Apple handles the payment and tells
              Cropped only that the purchase is there. We never see your payment details or your Apple
              Account.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Backups</h2>
            <p>
              Your iPhone&apos;s own backups, to iCloud or your computer, can include your crops in
              Photos and Cropped&apos;s settings, under your account with Apple.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Ads and tracking</h2>
            <p>
              Cropped has no ads and doesn&apos;t track you. The App Store version sends nothing, and
              what the beta counts isn&apos;t linked to you or combined with data from other companies.
              If you&apos;ve chosen to share analytics with app developers in your iPhone&apos;s
              settings, Apple may send us crash reports. If you test a beta through TestFlight, Apple
              passes on the feedback and crash reports you choose to send.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Changes</h2>
            <p>
              If this policy changes, the new version will be here, with the date it changed at the
              top.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Contact</h2>
            <p>
              If you have questions about this privacy policy, use the contact details on the{" "}
              <Link href="/cropped/support" className={link}>
                support page
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}

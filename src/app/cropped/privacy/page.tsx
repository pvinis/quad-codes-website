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
        <p className="mt-3 text-sm text-[#7a6b61]">Cropped · Last updated: 2026-12-27</p>

        <div className="mt-10 space-y-8 text-lg leading-8 text-[#4a3f38]">
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Summary</h2>
            <p>
              Cropped has no account, no ads and no tracking. Cropping runs on your iPhone, and your
              screenshots and crops stay there, unless you add a screenshot to a bug report. From
              version 1.1, Cropped contacts our server, and only when you open Ideas or Report a bug
              in Settings, or send a report. Version 1.0 from the App Store sends nothing. The
              TestFlight beta also counts how it&apos;s used, see below.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">
              What Cropped does on your iPhone
            </h2>
            <p>
              Cropped reads the screenshots and screen recordings you crop, finds the post in them,
              and saves the crop to your Photos. All of that runs on the phone itself. Your
              screenshots and crops aren&apos;t uploaded. The one exception is a screenshot you add
              to a bug report yourself.
            </p>
            <p className="mt-4">
              It keeps your settings, how many free crops you&apos;ve used this week and, from
              version 1.1, a short log of your last crops (see Bug reports), on the phone.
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
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Ideas</h2>
            <p>
              From version 1.1, Settings › Ideas shows a board where you can vote on what Cropped
              does next and suggest ideas. The board runs on our server at ideas.quadcodes.dev, on
              Cloudflare. Cropped contacts it only when you open Ideas or Report a bug, or send a
              report. Reading the board stores nothing.
            </p>
            <p className="mt-4">
              When you vote, suggest an idea or report one, the board keeps what you sent, with a
              random ID that Cropped makes on your iPhone, the app&apos;s version, the kind of
              device and the time. It doesn&apos;t keep your IP address, and never gets your name,
              your screenshots or your iPhone&apos;s name. An idea you suggest is public on the
              board once we approve it, with nothing that points to you.
            </p>
            <p className="mt-4">
              You choose to send all of this, by voting or posting. If you&apos;d like an idea you
              suggested removed, get in touch (see below).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Bug reports</h2>
            <p>
              From version 1.1, you can send a bug report in Settings. We get what you wrote, the
              screenshots you picked, the app&apos;s version, the language it shows, your
              iPhone&apos;s model, its iOS version and the time, with the same random ID. Cropped
              never adds a screenshot by itself. A screenshot can show other people&apos;s posts, so
              add only what helps.
            </p>
            <p className="mt-4">
              With Send Cropped&apos;s log on, the report also has a log of your last crops: sizes,
              positions, times, error codes, what you chose, and the versions of Cropped and iOS. No
              pictures, no text from them, no account names and no file names. You can read the log
              before you send it, or turn it off.
            </p>
            <p className="mt-4">
              Only we read your report. When we plan a fix, what you wrote goes into our private
              work list on GitHub, with your iPhone&apos;s model, its iOS version and the app&apos;s
              version, but without the screenshots or the log.
            </p>
            <p className="mt-4">
              When we close a report, we delete its screenshots and its log. If it&apos;s still open
              after 90 days, we delete them then. Cloudflare keeps a history of our database for up
              to 30 days, so a month later at the latest they&apos;re gone from there too. What you
              wrote stays, so we know what was fixed. If you&apos;d like a whole report removed, get
              in touch (see below) and tell us roughly what you wrote and when.
            </p>
            <p className="mt-4">
              If you add your email, only we see it, and we use it only to write to you about that
              report. We delete it 90 days after the report is closed.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">The TestFlight beta</h2>
            <p>
              This beta counts how the app is used: opens, crops started and finished, which options
              were on, and your answer when Cropped asks why a crop wasn&apos;t saved: the crop was
              wrong, or you changed your mind. No screenshots, no text from them, nothing that names
              you. With each count goes your iPhone&apos;s model, its iOS version and the app&apos;s
              build. The App Store version doesn&apos;t count this.
            </p>
            <p className="mt-4">
              The counts go to PostHog, on servers in the EU, under a random number made for each
              install. We don&apos;t keep IP addresses. You can turn it off in Settings › Testing.
            </p>
            <p className="mt-4">
              Only the beta asks why a crop wasn&apos;t saved. “Changed my mind” only adds your
              answer to the counts, and only when counting is on. “The crop was wrong”, and “Report
              it” when no post was found, open a bug report that is already filled in. Cropped
              contacts our server only when you send it.
            </p>
            <p className="mt-4">
              That report has the details of the crop: the size of the picture, where Cropped found
              the post, if two apps were side by side, what you moved, what you kept, and what you
              tapped. You can read them before you send it. They&apos;re part of the report&apos;s
              text, so they go into our private work list with it. The screenshot isn&apos;t added
              by itself: you can add it, add a similar one, or send no picture. From a recording
              it&apos;s one still, not the recording.
            </p>
            <p className="mt-4">
              If you were asked in the share sheet, or you leave to take a similar screenshot, the
              screenshot and the details wait on your iPhone until you finish the report in Cropped.
              After 7 days Cropped deletes them, the next time it starts.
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
              Cropped has no ads and doesn&apos;t track you. Nothing it sends is combined with data
              from other companies. Nothing is linked to you either, unless you put your email, your
              name, or a screenshot that shows who you are, in a bug report yourself. If you&apos;ve
              chosen to share analytics with app developers in your iPhone&apos;s settings, Apple
              may send us crash reports. If you test a beta through TestFlight, Apple passes on the
              feedback and crash reports you choose to send.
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

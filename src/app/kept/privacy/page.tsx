import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — Kept",
  description: "Kept privacy policy.",
};

const link = "underline decoration-[#ff5a36]/50 underline-offset-4 hover:decoration-[#ff5a36]";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#fbf6ef] px-6 py-10 text-[#1f1a17]">
      <article className="mx-auto max-w-2xl">
        <Link href="/kept" className="text-sm font-medium text-[#ff5a36] hover:text-[#1f1a17]">
          ← Kept
        </Link>

        <h1 className="mt-10 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[#7a6b61]">Last updated: 2026-12-28</p>

        <div className="mt-10 space-y-8 text-lg leading-8 text-[#4a3f38]">
          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Summary</h2>
            <p>
              Kept doesn&apos;t need an account, and doesn&apos;t sell your personal data. Your
              habits stay on your own devices. When your devices sync through the internet, what
              passes between them is sealed, so nothing in between, us included, can read it.
            </p>
            <p className="mt-4">
              From version 1.1, Kept sends crash reports, and anonymous stats about how it&apos;s
              used where you allow them. Neither ever includes your habits or your name, and you can
              turn either off in Settings › Privacy. On Android, two kits made by Google also tell
              Google how they&apos;re used. Kept&apos;s switches don&apos;t stop that: see
              Google&apos;s kits on Android.
            </p>
            <p className="mt-4">
              From version 1.15, on iPhone and iPad, you can vote on ideas for Kept and suggest your
              own in Settings › Ideas. What you send there is kept with a random ID, never your
              name. From version 1.17, you can also report a bug in Settings. We get what you write
              and the screenshots you pick, which can show your habits. We delete the screenshots
              when the report is closed.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">What stays on your device</h2>
            <p>
              Kept keeps your habits on your device: their names, icons, colors, schedules and
              reminder times, the days you marked done, skipped or failed and when you marked them,
              pauses, the habits you kept, and your settings. On iPhone and iPad its widgets read the
              same data. It also keeps the names and models of your devices, for the Devices list.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Syncing your devices</h2>
            <p>
              Syncing is optional, and only starts once you show a pairing code or scan one. The
              code carries a key that only your devices hold.
            </p>
            <p className="mt-4">
              Nearby, your devices find each other on the local network and sync directly, encrypted
              with that key. Away from each other, they sync through Kept&apos;s relay, which we run
              on Cloudflare. Everything your devices send it is sealed with your key, so the relay
              can&apos;t read your habits or change them. It keeps the sealed changes so a device that
              comes online later can catch up. It sees a random id for your group of devices, how big
              each change is and when it arrives, and when your devices connect. It sees the IP
              address a connection comes from, and keeps it only as a salted hash, to limit abuse.
            </p>
            <p className="mt-4">
              If you&apos;d like your group&apos;s sealed changes removed from the relay, get in touch
              (see below).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Backups</h2>
            <p>
              Your device&apos;s own backups, to iCloud or Google, can include your habits, under your
              account with Apple or Google. On Android, only the habits are backed up; the key your
              devices share is not.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Icon suggestions</h2>
            <p>
              When you name a habit, Kept can suggest an icon for it. On devices that have one, it
              asks the language model built into the device (Apple Intelligence on iPhone and iPad,
              Gemini Nano on Android). That runs on the device itself: the name isn&apos;t sent
              anywhere. On Android, Google&apos;s kit tells Google each time Kept asks, without the
              name: see Google&apos;s kits on Android.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Reminders</h2>
            <p>
              Reminders are local notifications, scheduled on your device. Kept asks for permission to
              send them, and you can change that at any time in your device&apos;s settings.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Ideas</h2>
            <p>
              On iPhone and iPad, Settings › Ideas shows a board where you can vote on what Kept
              does next and suggest ideas, one vote per device. The board runs on our server at
              ideas.bypavlos.dev, on Cloudflare. Older versions of Kept reach the same server at
              ideas.quadcodes.dev. Opening it sends a random ID that Kept makes on your device, so
              the board can show which votes and ideas are yours. Reading it stores nothing.
            </p>
            <p className="mt-4">
              When you vote, suggest an idea or report one, the board keeps what you sent, with the
              random ID, the app&apos;s version, and whether it&apos;s an iPhone or an iPad. It
              never gets your name, your habits or your device&apos;s name, and it doesn&apos;t keep
              your IP address. The random ID usually stays the same if you delete Kept and install
              it again. An idea you suggest is public on the board once we approve it, with nothing
              that points to you. If someone abuses the board, we can block their random ID, and no
              more ideas or votes from it get in.
            </p>
            <p className="mt-4">
              Once you&apos;ve voted or suggested something, and only while anonymous stats are on,
              Kept also tells the board on each day you open it, so we can see how many voters still
              use Kept. The board keeps those days for 90 days. When you open Kept, it also looks
              for news about your ideas and votes, which stores nothing.
            </p>
            <p className="mt-4">
              You choose to send all of this, by voting or posting. If you&apos;d like an idea you
              suggested removed, get in touch (see below).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Bug reports</h2>
            <p>
              On iPhone and iPad, Settings › Report a bug lets you tell us what went wrong. Nothing
              you write or pick is sent until you press Send. When you open it, Kept asks our server
              how your earlier reports are doing, with the same random ID as in Ideas and, if you
              sync your devices, a code they share. Once you&apos;ve sent a report, it also asks
              when you open Kept. Asking stores nothing.
            </p>
            <p className="mt-4">
              With a report, we get what you wrote, the screenshots you picked, your device&apos;s
              model, its version of iOS, the version and language of Kept, and the same random ID as
              in Ideas. If you sync your devices, we also get how many there are, when yours last
              synced, and two codes that let your other devices show the report too. Nobody can turn
              the codes back into your sync key or your devices&apos; names.
            </p>
            <p className="mt-4">
              Kept never adds your habits or your device&apos;s name to a report, and we don&apos;t
              keep your IP address. A screenshot of Kept can show your habits, so add only what you
              want us to see.
            </p>
            <p className="mt-4">
              With Send Kept&apos;s log on, the report also has what Kept noted in the last day:
              syncing, the relay and errors, with no habit names. It&apos;s on unless you turn it
              off.
            </p>
            <p className="mt-4">
              Only we read your reports, on the same server, at ideas.bypavlos.dev, on Cloudflare.
              When we plan a fix, what you wrote goes into our private work list on GitHub, with
              your device&apos;s model, its version of iOS and the version of Kept, but without the
              screenshots or the log.
            </p>
            <p className="mt-4">
              When we close a report, we delete its screenshots and its log. Cloudflare keeps a
              history of our database for up to 30 days, so a month later at the latest they&apos;re
              gone from there too. What you wrote stays, so we know what was fixed. If you&apos;d
              like a whole report removed, get in touch (see below) and tell us roughly what you
              wrote and when.
            </p>
            <p className="mt-4">
              The form also has a field for your email. If you fill it in, only we see it, and we
              use it only to write to you about that report. We delete it 90 days after the report
              is closed.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Crash reports</h2>
            <p>
              When Kept crashes, freezes or runs into an error, it sends a crash report: what went
              wrong in the app&apos;s code and what the app was doing, the app&apos;s version, the
              version of iOS or Android, and the device&apos;s model and state, like its memory,
              storage, battery and kind of connection. On Android it also says which permissions
              Kept has, and which store it came from. It never includes your habits, your
              device&apos;s name or your sync key. Versions before 1.20 also send the random name of
              the folder Kept is installed in, which can show that several reports came from the
              same installation, and your device&apos;s language (on iPhone and iPad also its
              region, calendar and time format). Sentry processes crash reports for us, in the
              United States, under the safeguards EU law requires for such transfers, and keeps them
              for 30 days.
            </p>
            <p className="mt-4">
              Crash reports are on from the start, so we can fix what breaks; we rely on our
              legitimate interest in keeping Kept working. You can turn them off in Settings ›
              Privacy.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Anonymous usage stats</h2>
            <p>
              Kept can send anonymous stats about how it&apos;s used, so we can see what helps and what
              to improve:
            </p>
            <ul className="mt-4 list-disc space-y-1 pl-6">
              <li>the app&apos;s version, and the version of iOS or Android</li>
              <li>whether it runs on a phone, a tablet or a foldable</li>
              <li>
                your App Store country, or on Android the region set on your phone (your SIM
                card&apos;s country if there&apos;s none), and the language your device is set to
              </li>
              <li>how many habits you have, on what kinds of schedules, and how many have reminders</li>
              <li>
                how many devices you&apos;ve paired, whether they&apos;re iPhones or Android phones,
                and whether they synced that day
              </li>
              <li>which features you use, like checking off, skipping a day, pausing, widgets and reminders</li>
              <li>
                a few of your settings: the hour your day ends, the day your week starts, the app
                icon, and whether Kept shows its wide layout
              </li>
            </ul>
            <p className="mt-4">
              They carry a random ID that isn&apos;t tied to you, and starts fresh every 13 months.
              They never include your habits&apos; names, notes or history, your device&apos;s name,
              your sync key, your location or your IP address. PostHog processes them for us in the
              EU, and keeps them for up to 25 months.
            </p>
            <p className="mt-4">
              In the EU and the EEA, Brazil, South Korea, India and China, Kept asks before sending
              any of these stats, and sends none of them unless you say yes: there, we rely on your
              consent. Everywhere else, Kept tells you once, after you&apos;ve used it a few times,
              and sends them unless you turn them off: there, we rely on our legitimate interest in
              improving Kept. Either way, Settings › Privacy has a switch, and &ldquo;What&apos;s
              shared&rdquo; there lists what&apos;s sent. Before version 1.20, that list leaves some
              of it out.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Google&apos;s kits on Android</h2>
            <p>
              On Android, Kept has two kits made by Google, both part of its ML Kit: one reads the
              QR code when you scan it, the other asks Gemini Nano for an icon. They do that work on
              your phone, so Google doesn&apos;t get what the camera sees or the names you type. But
              the kits do tell Google how they&apos;re used, each time you open the code scanner and
              each time Kept looks for an icon that its own list doesn&apos;t have.
            </p>
            <p className="mt-4">
              Google then gets what the kit did, how long it took and whether it failed; your
              phone&apos;s maker, model and version of Android; its language, region and time zone;
              your carrier and the kind of connection; the version of Kept; and a random ID for that
              installation of Kept. Like any server, Google&apos;s also sees your IP address. Google
              says it uses this to measure and improve the kits, to fix them and to spot misuse, and
              that the ID isn&apos;t meant to identify you or your phone.
            </p>
            <p className="mt-4">
              We don&apos;t get any of this, so we can&apos;t show it to you or delete it. The kits
              have no switch we can offer you, and turning off crash reports and stats in Kept
              doesn&apos;t stop them. Google lists what its kits can collect at{" "}
              <a
                href="https://developers.google.com/ml-kit/android-data-disclosure"
                className={`${link} break-words`}
              >
                developers.google.com/ml-kit/android-data-disclosure
              </a>
              , and its privacy policy, at{" "}
              <a href="https://policies.google.com/privacy" className={`${link} break-words`}>
                policies.google.com/privacy
              </a>
              , covers what it does with it. Kept on iPhone and iPad doesn&apos;t have these kits.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Ads and tracking</h2>
            <p>
              Kept has no ads, and doesn&apos;t track you: nothing we get from it is combined with
              data from other companies&apos; apps or websites, or used for advertising.
            </p>
            <p className="mt-4">
              Crash reports and stats aren&apos;t linked to you. Your votes, ideas and bug reports,
              and, while stats are on, the days you open Kept after voting or suggesting something,
              are linked to the random ID, not to your name. If you sync your devices, their bug
              reports are also linked to each other, by a code described under Bug reports. We only
              learn who you are if you put your email, your name, or a screenshot that shows who you
              are, in an idea or a bug report yourself.
            </p>
            <p className="mt-4">
              If you&apos;ve chosen to share analytics with app developers in your device&apos;s
              settings, Apple or Google may also send us crash reports. If you test a beta through
              TestFlight, Apple passes on the feedback and crash reports you choose to send.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-2xl font-semibold text-[#1f1a17]">Your choices</h2>
            <p>
              You can turn crash reports and stats off at any time in Settings › Privacy, and no
              more of them are sent from then on. That doesn&apos;t stop what Google&apos;s kits
              send on Android. Because crash reports and stats aren&apos;t linked to you, we
              can&apos;t pick out one person&apos;s to show or delete them. An idea or a bug report
              we can find and remove, if you tell us roughly what you wrote and when. If you have
              questions, get in touch (see below).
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
              <Link href="/kept/support" className={link}>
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

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support — Cropped",
  description: "Cropped support and troubleshooting.",
};

const link = "underline decoration-[#ff5a36]/50 underline-offset-4 hover:decoration-[#ff5a36]";

const questions = [
  {
    question: "The crop cut off part of the post, or kept too much.",
    answer:
      "With “Check first” on (Settings › When you crop), tap Adjust and drag a corner or an edge. It snaps to the photo's real edge.",
  },
  {
    question: "My screenshots don't show on the start screen.",
    answer:
      "The start screen needs Full Access to Photos. Tap Allow on the start screen, or change it in the iPhone's Settings › Privacy & Security › Photos › Cropped. Without it, Choose screenshots still works.",
  },
  {
    question: "Where did my crop go?",
    answer:
      "To Photos: as the newest photo, or right next to its screenshot. Settings › Save crops in Photos picks which. “Next to the screenshot” needs Full Access.",
  },
  {
    question: "How do I crop with the Action button?",
    answer:
      "Settings › More › Crop with the Action button shows the steps. One press then takes the screenshot, crops it and saves it.",
  },
  {
    question: "“Crop post” isn't in the share sheet.",
    answer:
      "In Photos, open a screenshot and tap Share. Scroll down to Edit Actions and add Crop post.",
  },
  {
    question: "Does it work with screen recordings?",
    answer: "Yes. Recordings are cropped the same way, and keep their sound.",
  },
  {
    question: "I bought Cropped for life on another iPhone.",
    answer:
      "Open the unlock screen (Settings › More › Cropped for life) and tap Restore purchase, signed in with the same Apple Account.",
  },
  {
    question: "How do I report a bug or suggest something?",
    answer:
      "From version 1.1, both are in Cropped's Settings. Report a bug sends us what went wrong, with screenshots if you add them. Ideas shows what others have asked for: vote, or suggest your own. With version 1.0, get in touch below.",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-[#fbf6ef] px-6 py-10 text-[#1f1a17]">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-[#ff5a36] hover:text-[#1f1a17]">
          ← quad.codes
        </Link>

        <h1 className="mt-10 text-4xl font-bold tracking-[-0.035em] sm:text-5xl">Support</h1>
        <p className="mt-6 text-lg leading-8 text-[#4a3f38]">
          Cropped crops a screenshot of a post down to just the post, on your iPhone. If something
          isn&apos;t working, the answers below may help. If not, get in touch.
        </p>

        <div className="mt-10 space-y-8">
          {questions.map((item) => (
            <section key={item.question}>
              <h2 className="text-xl font-semibold">{item.question}</h2>
              <p className="mt-2 text-lg leading-8 text-[#4a3f38]">{item.answer}</p>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-[1.5rem] bg-[#f7e6dc] p-6 text-[#4a3f38]">
          <h2 className="text-2xl font-semibold text-[#1f1a17]">Contact</h2>
          <p className="mt-3 leading-7">
            You can also use the{" "}
            <Link href="https://quad.codes/contact" className={link}>
              Quad.codes contact page
            </Link>
            .
          </p>
          <ul className="mt-4 space-y-2 leading-7">
            <li>
              Email:{" "}
              <Link href="mailto:help@pvinis.com" className={link}>
                help@pvinis.com
              </Link>
            </li>
            <li>
              Twitter:{" "}
              <Link href="https://x.com/pvinis" className={link}>
                @pvinis
              </Link>
            </li>
            <li>
              Bluesky:{" "}
              <Link href="https://bsky.app/profile/pav.vin" className={link}>
                @pav.vin
              </Link>
            </li>
          </ul>
        </section>
      </article>
    </main>
  );
}

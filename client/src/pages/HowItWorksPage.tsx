import { PageLayout } from "../components/layout/PageLayout";

const steps = [
  { title: "1. Create a room", text: "Click “New room” and a unique room code is generated instantly. No account or sign-up needed." },
  { title: "2. Share the link", text: "Send the link or code to anyone. They open it in any modern browser — nothing to download or install." },
  { title: "3. Allow camera & mic", text: "Your browser asks permission to use your camera and microphone. You can toggle either one at any time, or share your screen." },
  { title: "4. Talk directly", text: "Audio and video travel peer-to-peer using WebRTC. A signalling server only helps participants find each other." },
  { title: "5. Chat alongside", text: "Use the built-in text chat during the call. Leave the room and everything is gone." },
];

export const HowItWorksPage = () => (
  <PageLayout
    title="How it works"
    intro="Huddle connects browsers directly, so calls start fast and stay simple."
  >
    {steps.map((s) => (
      <div key={s.title} className="glass rounded-2xl p-5">
        <h2 className="text-sm font-semibold">{s.title}</h2>
        <p className="mt-1 text-xs text-ink-soft">{s.text}</p>
      </div>
    ))}
  </PageLayout>
);

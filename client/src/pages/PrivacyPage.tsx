import { PageLayout } from "../components/layout/PageLayout";

const sections = [
  { title: "Peer-to-peer media", text: "Audio and video are sent directly between participants' browsers using WebRTC. Our servers do not receive, record or store your media." },
  { title: "What the server sees", text: "A signalling server relays connection details (room code, peer IDs) so participants can connect, and relays chat messages while you are in the room. Nothing is kept after the room closes." },
  { title: "Camera & microphone", text: "Access is requested by your browser and used only during a call. You can turn them off or revoke permission in browser settings at any time." },
  { title: "No accounts, no tracking", text: "We don't require sign-up and don't sell your data. Any display name you enter is shared only with others in the same room." },
  { title: "Your responsibility", text: "Anyone with a room link can join, so share it only with people you trust. Because connections are peer-to-peer, participants can see each other's IP addresses." },
];

export const PrivacyPage = () => (
  <PageLayout
    title="Privacy"
    intro="Short version: your calls go straight between participants, and we keep nothing."
  >
    {sections.map((s) => (
      <div key={s.title} className="glass rounded-2xl p-5">
        <h2 className="text-sm font-semibold">{s.title}</h2>
        <p className="mt-1 text-xs text-ink-soft">{s.text}</p>
      </div>
    ))}
  </PageLayout>
);

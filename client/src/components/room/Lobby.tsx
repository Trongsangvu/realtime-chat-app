import { ArrowLeftIcon, CheckIcon, ClipboardIcon } from "@heroicons/react/24/outline";
import classNames from "classnames";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { NameInput } from "../../common/name";
import { UserContext } from "../../context/UserContext";
import { routes } from "../../routes/paths";
import { Avatar } from "../common/Avatar";
import { Button } from "../common/Button";
import { Logo } from "../common/Logo";
import { MediaControls } from "./MediaControls";
import { VideoPlayer } from "./VideoPlayer";

interface LobbyProps {
  roomId?: string;
  stream?: MediaStream;
  micOn: boolean;
  camOn: boolean;
  onToggleMic: () => void;
  onToggleCam: () => void;
  onJoin: () => void;
}

export const Lobby = ({
  roomId = "",
  stream,
  micOn,
  camOn,
  onToggleMic,
  onToggleCam,
  onJoin,
}: LobbyProps) => {
  const { userName, userId } = useContext(UserContext);
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable (insecure context) – ignore */
    }
  };

  const hasCamera = !!stream && stream.getVideoTracks().length > 0;
  const showAvatar = !hasCamera || !camOn;

  const status = !stream
    ? "Waiting for camera permission…"
    : !hasCamera
      ? "No camera found"
      : "Camera is off";

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-6">
      <header className="flex items-center justify-between">
        <Link to={routes.home} aria-label="Huddle home">
          <Logo />
        </Link>
        <Link
          to={routes.home}
          className="flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/70 px-3 py-1.5 text-xs font-medium text-brand-600 transition hover:bg-white"
        >
          <ArrowLeftIcon className="h-3 w-3" /> Back to home
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center py-8">
        <div className="glass grid w-full gap-8 rounded-[2rem] p-4 sm:p-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-10">
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 shadow-card">
            <div className={showAvatar ? "invisible" : "h-full w-full"}>
              <VideoPlayer stream={stream} mirror />
            </div>

            {showAvatar && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-xs text-white/70">
                <Avatar
                  name={userName || "You"}
                  seed={userId || "you"}
                />
                {status}
              </div>
            )}

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
              <span
                className={classNames(
                  "h-1.5 w-1.5 rounded-full",
                  micOn ? "bg-emerald-400" : "bg-rose-400"
                )}
              />
              {micOn ? "Mic on" : "Mic off"}
            </div>

            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">
              <MediaControls
                micOn={micOn}
                camOn={camOn}
                onToggleMic={onToggleMic}
                onToggleCam={onToggleCam}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:py-4">
            <h1 className="font-display text-3xl font-bold leading-tight md:text-4xl">
              Ready to <span className="text-gradient">join?</span>
            </h1>
            <p className="mt-2 text-sm text-ink-soft">
              Check your camera and mic, then pick a name.
            </p>

            <label className="mt-7 block text-xs font-medium text-ink-soft">
              Your name
              <div className="mt-1.5">
                <NameInput onEnter={onJoin} />
              </div>
            </label>

            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-brand-100 bg-white/70 p-3">
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-wide text-ink-soft">
                  Room code
                </div>
                <div className="truncate font-mono text-xs font-semibold">
                  {roomId}
                </div>
              </div>
              <Button
                variant="secondary"
                onClick={copyLink}
                className="shrink-0 whitespace-nowrap px-3 py-1.5 text-xs"
              >
                {copied ? (
                  <CheckIcon className="h-3.5 w-3.5" />
                ) : (
                  <ClipboardIcon className="h-3.5 w-3.5" />
                )}
                {copied ? "Copied!" : "Copy link"}
              </Button>
            </div>

            <Button
              onClick={onJoin}
              testId="join-button"
              className="mt-6 w-full py-3 text-sm"
            >
              Join now
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

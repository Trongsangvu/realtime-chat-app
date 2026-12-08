import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/paths";
import { HomeHeader } from "../home/HomeHeader";

type Props = { title: string; intro: string; children: ReactNode };

export const PageLayout = ({ title, intro, children }: Props) => (
  <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-6">
    <HomeHeader />
    <main className="flex-1 py-12">
      <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-sm text-ink-soft">{intro}</p>
      <div className="mt-10 space-y-4">{children}</div>
      <Link to={routes.home} className="mt-10 inline-block text-xs text-brand-600 hover:underline">
        ← Back to home
      </Link>
    </main>
  </div>
);

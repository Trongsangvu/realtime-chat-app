/** Single source of truth for every URL in the app. */
export const routes = {
  home: "/",
  howItWorks: "/how-it-works",
  privacy: "/privacy",
  room: "/room/:id",
} as const;

/** Builders for parameterised paths. */
export const paths = {
  room: (id: string) => routes.room.replace(":id", encodeURIComponent(id)),
};

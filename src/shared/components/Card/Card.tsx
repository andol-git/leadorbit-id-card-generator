import type { PropsWithChildren } from "react";

export const Card = ({ children }: PropsWithChildren) => {
  return <div className="rounded-xl bg-white p-6 shadow">{children}</div>;
};

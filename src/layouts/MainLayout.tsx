import type { PropsWithChildren } from "react";

export const MainLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b bg-white px-6 py-4 shadow-sm">
        <h1 className="text-2xl font-bold">ID Card Generator</h1>
      </header>

      <main className="mx-auto max-w-7xl p-6">{children}</main>
    </div>
  );
};

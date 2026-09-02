import { Suspense } from "react";

export default function SelectedCountryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<SelectedCountryLoading />}>
      {children}
    </Suspense>
  );
}

function SelectedCountryLoading() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#111111] text-white">
      <div className="flex flex-col items-center gap-4">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white" />
        <p className="text-sm tracking-[0.3em] text-white/70">LOADING NIGERIA</p>
      </div>
    </div>
  );
}

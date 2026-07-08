"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Music } from "lucide-react";
import TopHeader from "@/components/layout/TopHeader";
import BottomNav from "@/components/layout/BottomNav";
import { useProgress } from "@/components/providers/ProgressProvider";

export default function TabsLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { progress, ready } = useProgress();

  // No instrument chosen yet → onboarding first.
  useEffect(() => {
    if (ready && !progress.instrument) router.replace("/onboarding");
  }, [ready, progress.instrument, router]);

  if (!ready || !progress.instrument) {
    return (
      <main className="flex min-h-dvh items-center justify-center">
        <Music className="animate-bounce text-muted" size={40} />
      </main>
    );
  }

  return (
    <>
      <TopHeader
        instrument={progress.instrument}
        streak={progress.streak}
        hearts={progress.hearts}
      />
      <main className="mx-auto w-full max-w-md flex-1 px-4 pb-28 pt-4">
        {children}
      </main>
      <BottomNav />
    </>
  );
}

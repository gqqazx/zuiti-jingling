import { Suspense } from "react";
import { GenerateExperience } from "@/components/generate/GenerateExperience";
import { HomeNavbar } from "@/components/home/HomeNavbar";

export default function GeneratePage() {
  return (
    <>
      <HomeNavbar />
      <main className="min-h-[calc(100vh-60px)] pt-[60px]">
        <Suspense
          fallback={
            <div className="mx-auto max-w-[640px] px-[var(--space-4)] pt-[var(--space-10)] text-[14px] text-[color:var(--color-text-muted)] lg:px-[var(--space-8)]">
              加载中…
            </div>
          }
        >
          <GenerateExperience />
        </Suspense>
      </main>
    </>
  );
}

import { ScriptLibrary } from "@/components/library/ScriptLibrary";
import { HomeNavbar } from "@/components/home/HomeNavbar";

export default function LibraryPage() {
  return (
    <>
      <HomeNavbar />
      <main className="min-h-[calc(100vh-60px)] bg-[color:var(--color-bg-primary)] pt-[60px]">
        <ScriptLibrary />
      </main>
    </>
  );
}

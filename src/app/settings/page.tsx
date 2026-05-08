import { HomeNavbar } from "@/components/home/HomeNavbar";
import { SettingsPageClient } from "@/app/settings/SettingsPageClient";

export default function SettingsPage() {
  return (
    <>
      <HomeNavbar />
      <main className="min-h-[calc(100vh-60px)] pt-[60px]">
        <SettingsPageClient />
      </main>
    </>
  );
}

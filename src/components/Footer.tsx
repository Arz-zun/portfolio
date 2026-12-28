import { profile } from "@/data/cv";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(159,212,191,0.15)] bg-[#0f241f] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-[#7aa892] sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {profile.name}
        </p>
        <p className="tracking-wide">
          React · Next.js · Java · Built in Kathmandu
        </p>
      </div>
    </footer>
  );
}

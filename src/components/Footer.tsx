import { MapPin } from "lucide-react";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-10 text-[0.9375rem] text-muted sm:px-8">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p className="flex items-center gap-2">
        <MapPin aria-hidden="true" className="size-4" />
        {profile.location}
      </p>
    </footer>
  );
}

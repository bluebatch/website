import Link from "next/link";
import { resolveHref } from "@/lib/get-canonical-path";
import { featureHref } from "./features";

// Umschalter zwischen den drei Seiten einer Integration.

const tabs = [
  { key: "beschreibung", label: "Beschreibung", path: undefined },
  { key: "use-cases", label: "Use Cases", path: "use-cases" },
  { key: "angebot", label: "Angebot", path: "angebot" },
] as const;

export type FeatureTab = (typeof tabs)[number]["key"];

export default function FeatureTabs({ slug, active }: { slug: string; active: FeatureTab }) {
  return (
    <nav aria-label="Seiten dieser Integration" className="mt-10 flex justify-center">
      <ul className="inline-flex rounded-full bg-gray-100 p-1">
        {tabs.map(({ key, label, path }) => (
          <li key={key}>
            <Link
              href={resolveHref(featureHref(slug, path))}
              aria-current={key === active ? "page" : undefined}
              className={`block rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-6 ${
                key === active ? "bg-white text-primary-700 shadow-sm" : "text-gray-600 hover:text-primary-700"
              }`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

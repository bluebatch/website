import { CircleAlert, CircleCheck, TriangleAlert } from "lucide-react";

// Muster eines Audit-Berichts für die Seiten zum Claude Audit. Beispieldaten,
// deshalb immer mit dem Hinweis „Muster“.

const FINDINGS = [
  {
    level: "Sofort",
    tone: "text-red-700 bg-red-50 ring-red-200",
    icon: CircleAlert,
    title: "Skill aus unbekannter Quelle",
    text: "Führt beim Laden ein Skript aus. Entfernen.",
  },
  {
    level: "Bald",
    tone: "text-amber-800 bg-amber-50 ring-amber-200",
    icon: TriangleAlert,
    title: "MCP-Server mit Schreibrecht",
    text: "Lesen genügt für den Zweck. Rechte senken.",
  },
  {
    level: "Bald",
    tone: "text-amber-800 bg-amber-50 ring-amber-200",
    icon: TriangleAlert,
    title: "Privates Konto im Einsatz",
    text: "Auf ein Firmenkonto umziehen.",
  },
  {
    level: "In Ordnung",
    tone: "text-green-800 bg-green-50 ring-green-200",
    icon: CircleCheck,
    title: "Rückfrage vor Befehlen aktiv",
    text: "Keine Änderung nötig.",
  },
];

export default function AuditReportMock({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-md ${className}`}>
      <div className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgba(0,33,74,0.4)] ring-1 ring-gray-900/5">
        <div className="bg-gradient-to-br from-primary-700 to-primary-900 px-6 py-5 text-white sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
            Muster
          </p>
          <p className="mt-1 text-xl font-bold">Claude Audit: Bericht</p>
        </div>
        <ul className="divide-y divide-gray-100 px-6 py-2 sm:px-7">
          {FINDINGS.map(({ level, tone, icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 py-4">
              <Icon
                className={`mt-0.5 h-5 w-5 shrink-0 ${tone.split(" ")[0]}`}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-gray-900">{title}</p>
                <p className="text-sm text-gray-600">{text}</p>
              </div>
              <span
                className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tone}`}
              >
                {level}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-4 text-center text-sm text-gray-500">
        Muster mit Beispieldaten
      </p>
    </div>
  );
}

import { ReactNode } from "react";
import {
  ArrowDown,
  Bot,
  CheckCircle2,
  Circle,
  KeyRound,
  Lock,
  MessageSquareText,
  ShieldCheck,
  ShieldX,
  XCircle,
} from "lucide-react";
import { BrowserFrame } from "@/components/mockups";

// Seitenspezifische Mock-Grafiken für /managed-claude/app-werkstatt (Mockup).
// Alle Werte sind Beispieldaten.

// ── Hero: Ablauf von der Anfrage bis zur App ────────────────────────────────

function FlowStep({
  icon,
  title,
  badge,
  dark = false,
  children,
}: {
  icon: ReactNode;
  title: string;
  badge?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex items-center gap-4 rounded-2xl p-4 ${
        dark
          ? "bg-gradient-to-br from-primary-800 to-primary-950 text-white shadow-xl shadow-primary-900/30"
          : "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200"
      }`}
    >
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          dark ? "bg-white/10 text-secondary-400 ring-1 ring-white/15" : "bg-primary-50 text-primary-700"
        }`}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className="font-bold leading-tight">{title}</p>
          {badge && (
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                dark ? "bg-secondary-400 text-primary-950" : "bg-primary-50 text-primary-700 ring-1 ring-primary-100"
              }`}
            >
              {badge}
            </span>
          )}
        </div>
        <p className={`mt-1 text-sm leading-snug ${dark ? "text-primary-100" : "text-gray-500"}`}>{children}</p>
      </div>
    </div>
  );
}

function Arrow({ children }: { children: string }) {
  return (
    <div className="flex items-center gap-3 py-1 pl-[29px]" aria-hidden>
      <span className="flex h-6 w-3.5 flex-col items-center">
        <span className="w-px flex-1 bg-primary-300" />
        <ArrowDown className="-mt-1 h-3.5 w-3.5 text-primary-500" />
      </span>
      <span className="text-[11px] font-medium uppercase tracking-wide text-gray-400">{children}</span>
    </div>
  );
}

const CHECKS = ["Secrets", "Pakete", "Code", "Image", "Rechte"];

export function AblaufGrafik() {
  return (
    <figure className="rounded-3xl bg-gradient-to-br from-gray-50 to-primary-50/70 p-4 ring-1 ring-gray-200 sm:p-6">
      <FlowStep icon={<MessageSquareText className="h-5 w-5" />} title="Fachabteilung" badge="Einkauf">
        „Ich brauche eine Übersicht aller offenen Bestellungen je Lieferant.“
      </FlowStep>
      <Arrow>Claude Code baut</Arrow>
      <FlowStep icon={<Bot className="h-5 w-5" />} title="Arbeitsplatz in der App-Werkstatt" badge="Container">
        Plan, Code und Test mit Beispieldaten, nie auf dem Laptop
      </FlowStep>
      <Arrow>vor jeder Veröffentlichung</Arrow>
      <div className="rounded-2xl bg-gradient-to-br from-primary-800 to-primary-950 p-4 text-white shadow-xl shadow-primary-900/30">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-secondary-400" aria-hidden />
          <p className="font-bold">Prüfung</p>
          <span className="ml-auto rounded-full bg-secondary-400 px-2 py-0.5 text-[11px] font-semibold text-primary-950">
            5 von 5
          </span>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {CHECKS.map((c) => (
            <span key={c} className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-xs ring-1 ring-white/15">
              <CheckCircle2 className="h-3 w-3 text-green-400" aria-hidden />
              {c}
            </span>
          ))}
        </div>
      </div>
      <Arrow>hinter dem Firmen-Login</Arrow>
      <FlowStep icon={<Lock className="h-5 w-5" />} title="Bestell-Übersicht ist live" badge="SSO">
        Freigegeben für Einkauf und Geschäftsführung, Ihre IT sieht jede App
      </FlowStep>
    </figure>
  );
}

// ── Fachabteilung: aus einem Satz wird eine App ─────────────────────────────

const ROWS = [
  { lieferant: "Müller Stahl GmbH", offen: 14, wert: "48.200 €", status: "überfällig" },
  { lieferant: "Nordlicht Verpackung", offen: 6, wert: "9.850 €", status: "im Plan" },
  { lieferant: "Brandt Elektro", offen: 9, wert: "21.400 €", status: "im Plan" },
  { lieferant: "Weber Logistik", offen: 3, wert: "4.120 €", status: "überfällig" },
];

export function AppEntstehtMock() {
  return (
    <div className="space-y-4">
      <div className="ml-auto max-w-sm rounded-2xl rounded-br-md bg-primary-700 px-4 py-3 text-sm text-white shadow-lg">
        Zeig mir alle offenen Bestellungen je Lieferant, überfällige rot markiert. Und bitte ein Export für Excel.
      </div>
      <div className="max-w-sm rounded-2xl rounded-bl-md bg-white px-4 py-3 text-sm text-gray-700 shadow ring-1 ring-gray-200">
        <p className="font-semibold text-gray-900">Plan</p>
        <ul className="mt-1 space-y-1">
          {["Bestellungen aus dem ERP lesen (nur lesen)", "Tabelle je Lieferant mit Ampel", "Export als Excel-Datei", "Mit Beispieldaten testen"].map((p) => (
            <li key={p} className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-green-600" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <BrowserFrame url="bestellungen.apps.ihre-firma.de">
        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between">
            <p className="font-bold text-gray-900">Offene Bestellungen</p>
            <span className="rounded-md bg-primary-600 px-2.5 py-1 text-xs font-semibold text-white">Excel-Export</span>
          </div>
          <table className="mt-3 w-full text-left text-xs sm:text-sm">
            <thead className="text-gray-500">
              <tr>
                <th className="py-1.5 font-medium">Lieferant</th>
                <th className="py-1.5 text-right font-medium">Offen</th>
                <th className="py-1.5 text-right font-medium">Wert</th>
                <th className="py-1.5 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-gray-800">
              {ROWS.map((r) => (
                <tr key={r.lieferant}>
                  <td className="py-1.5">{r.lieferant}</td>
                  <td className="py-1.5 text-right">{r.offen}</td>
                  <td className="py-1.5 text-right">{r.wert}</td>
                  <td className="py-1.5 text-right">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        r.status === "überfällig" ? "bg-red-50 text-red-700" : "bg-green-50 text-green-700"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[11px] text-gray-400">Beispieldaten</p>
        </div>
      </BrowserFrame>
    </div>
  );
}

// ── IT: Prüfprotokoll vor dem Release ───────────────────────────────────────

type CheckState = "ok" | "fail" | "skip";

function CheckLine({ state, children, tool }: { state: CheckState; children: ReactNode; tool: string }) {
  const Icon = state === "ok" ? CheckCircle2 : state === "fail" ? XCircle : Circle;
  const color = state === "ok" ? "text-green-600" : state === "fail" ? "text-red-600" : "text-gray-300";
  return (
    <li className="flex items-center gap-3 py-1.5 text-sm">
      <Icon className={`h-4 w-4 shrink-0 ${color}`} aria-hidden />
      <span className={state === "skip" ? "text-gray-400" : "text-gray-800"}>{children}</span>
      <span className="ml-auto font-mono text-[11px] text-gray-400">{tool}</span>
    </li>
  );
}

export function PruefprotokollMock() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="rounded-2xl bg-white p-4 shadow ring-1 ring-gray-200">
        <p className="font-mono text-xs text-gray-500">bestellungen · Lauf 1</p>
        <ul className="mt-2 divide-y divide-gray-100">
          <CheckLine state="ok" tool="Trivy">Secrets</CheckLine>
          <CheckLine state="ok" tool="Trivy">Pakete und CVEs</CheckLine>
          <CheckLine state="fail" tool="Semgrep">Code-Analyse</CheckLine>
          <CheckLine state="skip" tool="Trivy">Container-Image</CheckLine>
          <CheckLine state="skip" tool="SSO">Veröffentlichen</CheckLine>
        </ul>
        <div className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs text-red-800 ring-1 ring-red-100">
          <strong>Blockiert:</strong> Formel-Injektion im Excel-Export, app.py Zeile 118. Nichts geht live.
        </div>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow ring-1 ring-gray-200">
        <p className="font-mono text-xs text-gray-500">bestellungen · Lauf 2</p>
        <ul className="mt-2 divide-y divide-gray-100">
          <CheckLine state="ok" tool="Trivy">Secrets</CheckLine>
          <CheckLine state="ok" tool="Trivy">Pakete und CVEs</CheckLine>
          <CheckLine state="ok" tool="Semgrep">Code-Analyse</CheckLine>
          <CheckLine state="ok" tool="Trivy">Container-Image</CheckLine>
          <CheckLine state="ok" tool="SSO">Veröffentlichen</CheckLine>
        </ul>
        <div className="mt-3 rounded-lg bg-green-50 p-2.5 text-xs text-green-800 ring-1 ring-green-100">
          <strong>Live:</strong> Claude hat den Export abgesichert, alle Prüfungen bestanden.
        </div>
      </div>
    </div>
  );
}

// ── IT: Secrets im Tresor ────────────────────────────────────────────────────

const SECRETS = [
  ["Connection String", "ERP_DB_URL"],
  ["API-Schlüssel", "MAPS_API_KEY"],
  ["Passwort", "SMTP_PASSWORT"],
];

export function TresorMock() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-200">
      <div className="flex items-center gap-2">
        <KeyRound className="h-4 w-4 text-primary-600" aria-hidden />
        <p className="font-semibold text-gray-900">Tresor · bestellungen</p>
      </div>
      <ul className="mt-3 divide-y divide-gray-100 text-sm">
        {SECRETS.map(([art, name]) => (
          <li key={name} className="flex items-center gap-3 py-2">
            <span className="w-32 shrink-0 text-gray-500">{art}</span>
            <span className="font-mono text-xs text-gray-800">{name}</span>
            <span className="ml-auto font-mono text-gray-400">••••••••</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 p-2.5 text-xs text-red-800 ring-1 ring-red-100">
        <ShieldX className="h-4 w-4 shrink-0" aria-hidden />
        Verweigert: Claude wollte ERP_DB_URL im Klartext lesen.
      </div>
    </div>
  );
}

// ── IT: Freigaben je Abteilung ───────────────────────────────────────────────

const TEAMS = ["Einkauf", "Vertrieb", "Controlling", "GF"];
const APPS: { name: string; access: boolean[] }[] = [
  { name: "Offene Bestellungen", access: [true, false, true, true] },
  { name: "Angebotsrechner", access: [false, true, false, true] },
  { name: "Urlaubsplan", access: [true, true, true, true] },
];

export function FreigabenMock() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-200">
      <div className="rounded-lg bg-primary-50 p-3 text-sm text-primary-900 ring-1 ring-primary-100">
        <p>
          <strong>Antrag:</strong> Controlling möchte „Offene Bestellungen“ sehen.
        </p>
        <div className="mt-2 flex gap-2">
          <span className="rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-gray-600 ring-1 ring-gray-200">Ablehnen</span>
          <span className="rounded-md bg-primary-600 px-2.5 py-1 text-xs font-semibold text-white">Freigeben</span>
        </div>
      </div>
      <table className="mt-4 w-full text-left text-xs sm:text-sm">
        <thead className="text-gray-500">
          <tr>
            <th className="py-1.5 font-medium">App</th>
            {TEAMS.map((t) => (
              <th key={t} className="py-1.5 text-center font-medium">
                {t}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {APPS.map((a) => (
            <tr key={a.name}>
              <td className="py-2 text-gray-800">{a.name}</td>
              {a.access.map((ok, i) => (
                <td key={i} className="py-2 text-center">
                  {ok ? (
                    <CheckCircle2 className="mx-auto h-4 w-4 text-green-600" aria-label="freigegeben" />
                  ) : (
                    <Lock className="mx-auto h-4 w-4 text-gray-300" aria-label="gesperrt" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[11px] text-gray-400">Beispieldaten. Login über Ihr Firmen-SSO.</p>
    </div>
  );
}

// ── IT: Budget je Team im Gateway ────────────────────────────────────────────

const BUDGETS = [
  { team: "Einkauf", used: 62, eur: "124 € von 200 €" },
  { team: "Vertrieb", used: 35, eur: "105 € von 300 €" },
  { team: "Controlling", used: 12, eur: "18 € von 150 €" },
];

export function BudgetMock() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow ring-1 ring-gray-200">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-primary-600" aria-hidden />
        <p className="font-semibold text-gray-900">Private Claude AI Gateway</p>
        <span className="ml-auto rounded-full bg-primary-50 px-2 py-0.5 text-[11px] font-semibold text-primary-700 ring-1 ring-primary-100">
          Frankfurt
        </span>
      </div>
      <ul className="mt-4 space-y-3">
        {BUDGETS.map((b) => (
          <li key={b.team}>
            <div className="flex justify-between text-sm">
              <span className="text-gray-800">{b.team}</span>
              <span className="text-gray-500">{b.eur}</span>
            </div>
            <div className="mt-1 h-2 rounded-full bg-gray-100">
              <div className="h-2 rounded-full bg-gradient-to-r from-secondary-500 to-primary-600" style={{ width: `${b.used}%` }} />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[11px] text-gray-400">Monatsbudget für Modellaufrufe, Beispielwerte</p>
    </div>
  );
}

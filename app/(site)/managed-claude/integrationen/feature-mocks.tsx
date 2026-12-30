import type { ReactNode } from "react";
import { BrowserFrame, PortalMock } from "@/components/mockups";

// Mock-Screenshots aus dem Portal für Agenten und Wissen (Beispieldaten).

function PortalWindow({ path, title, children }: { path: string; title: string; children: ReactNode }) {
  return (
    <BrowserFrame url={`dashboard-ai-gateway.bluebatch.io${path}`}>
      <div className="space-y-4 bg-white p-5 text-left text-[12px] text-gray-900 sm:p-6">
        <div className="text-[15px] font-semibold">{title}</div>
        {children}
      </div>
    </BrowserFrame>
  );
}

const agents = [
  { name: "Posteingang vorbereiten", plan: "Werktags, 07:00 Uhr", cost: "4,10 €", limit: "20 €" },
  { name: "Rechtsänderungen der Woche", plan: "Montags, 06:30 Uhr", cost: "1,80 €", limit: "10 €" },
  { name: "Offene Punkte aus dem ERP", plan: "Freitags, 14:00 Uhr", cost: "0,90 €", limit: "10 €" },
];

export function AgentsScreen() {
  return (
    <PortalWindow path="/agenten" title="Agenten">
      <PortalMock.Intro>Aufgaben, die Claude nach Zeitplan selbst erledigt.</PortalMock.Intro>
      <div className="space-y-2">
        {agents.map((agent) => (
          <PortalMock.Card key={agent.name} className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <div className="min-w-0 flex-1 basis-48">
              <div className="font-semibold">{agent.name}</div>
              <div className="text-[11px] text-gray-500">{agent.plan}</div>
            </div>
            <PortalMock.Badge tone="ok">Letzter Lauf erfolgreich</PortalMock.Badge>
            <div className="text-[11px] tabular-nums text-gray-600">
              {agent.cost} von {agent.limit}
            </div>
            <PortalMock.Switch />
          </PortalMock.Card>
        ))}
      </div>
    </PortalWindow>
  );
}

const steps = [
  ["Outlook", "12 neue Mails gelesen"],
  ["Outlook", "4 Antwortentwürfe angelegt"],
  ["Ergebnis", "Übersicht nach Dringlichkeit geschrieben"],
];

export function AgentRunScreen() {
  return (
    <PortalWindow path="/agenten" title="Posteingang vorbereiten · Lauf von 07:00 Uhr">
      <PortalMock.Stats
        items={[
          { label: "Status", value: "Fertig" },
          { label: "Dauer", value: "2:40 min" },
          { label: "Kosten", value: "0,21 €" },
          { label: "Schritte", value: "17" },
        ]}
      />
      <PortalMock.Section title="Verlauf">
        <div className="space-y-1.5">
          {steps.map(([tool, text]) => (
            <div key={text} className="flex items-center gap-2 rounded-md border border-gray-200 px-2.5 py-1.5">
              <PortalMock.Badge tone="accent">{tool}</PortalMock.Badge>
              <span className="text-gray-700">{text}</span>
            </div>
          ))}
        </div>
      </PortalMock.Section>
      <PortalMock.Card className="leading-relaxed text-gray-700">
        Drei Mails sind eilig: Fristverlängerung Weber, Rückfrage Finanzamt, Terminwunsch Kaya. Vier Entwürfe liegen zur
        Prüfung in Outlook.
      </PortalMock.Card>
    </PortalWindow>
  );
}

const entries = [
  ["12.11.2026", "Ansprechpartnerin im Einkauf ist jetzt Frau Kaya.", "Telefonat Weber"],
  ["26.10.2026", "Angebote nur als PDF, Zahlungsziel 30 Tage.", "Mail von Herrn Müller"],
  ["02.10.2026", "Lieferungen nur an das Lager in Fürth.", "Protokoll Jour fixe"],
];

export function KnowledgeScreen() {
  return (
    <PortalWindow path="/wissen" title="Müller GmbH">
      <div className="flex flex-wrap gap-1.5">
        <PortalMock.Badge tone="accent">Firma</PortalMock.Badge>
        <PortalMock.Badge>Bereich Team</PortalMock.Badge>
      </div>
      <PortalMock.Card className="leading-relaxed text-gray-700">
        Großhandelskunde seit 2019. Angebote gehen als PDF an Frau Kaya im Einkauf, Zahlungsziel 30 Tage, Lieferung ans
        Lager in Fürth.
      </PortalMock.Card>
      <PortalMock.Section title="Einträge">
        <div className="space-y-1.5">
          {entries.map(([date, text, source]) => (
            <div key={date} className="rounded-md border border-gray-200 px-2.5 py-2">
              <div className="text-gray-800">{text}</div>
              <div className="mt-0.5 text-[10px] text-gray-500">
                {date} · Quelle: {source}
              </div>
            </div>
          ))}
        </div>
      </PortalMock.Section>
    </PortalWindow>
  );
}

export function DesignScreen() {
  return (
    <BrowserFrame>
      <div className="grid gap-4 bg-white p-5 text-left text-[12px] sm:grid-cols-[1fr_1.6fr] sm:p-6">
        <div className="space-y-3">
          <div className="rounded-xl bg-gray-100 px-3 py-2 leading-relaxed text-gray-800">
            Bau mir eine Startseite für unser Kundenportal, in unseren Farben. Oben offene Aufträge, darunter die letzten
            Dokumente.
          </div>
          <div className="leading-relaxed text-gray-600">
            Der Entwurf steht. Ich habe Ihr Design System verwendet. Soll die Auftragsliste nach Lieferdatum sortiert sein?
          </div>
          <div className="rounded-xl bg-gray-100 px-3 py-2 text-gray-800">Ja, und die Überschrift kleiner.</div>
        </div>
        <div className="overflow-hidden rounded-lg ring-1 ring-gray-200" aria-hidden>
          <div className="bg-primary-900 px-4 py-3 font-semibold text-white">Kundenportal</div>
          <div className="space-y-3 bg-gray-50 p-4">
            <div className="grid grid-cols-3 gap-2">
              {["8 offen", "3 heute", "1 Rückfrage"].map((label) => (
                <div key={label} className="rounded-md bg-white p-3 font-semibold text-primary-800 ring-1 ring-gray-200">
                  {label}
                </div>
              ))}
            </div>
            {["Auftrag 4711 · 04.01.", "Auftrag 4698 · 07.01.", "Auftrag 4702 · 11.01."].map((label) => (
              <div key={label} className="rounded-md bg-white px-3 py-2 text-gray-700 ring-1 ring-gray-200">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

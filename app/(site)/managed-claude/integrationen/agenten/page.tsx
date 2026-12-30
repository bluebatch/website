import { FileSearch, Inbox, ListChecks } from "lucide-react";
import { InternalLink } from "@/components/buttons";
import FeaturePage, { featureMetadata } from "../feature-page";
import { AgentRunScreen, AgentsScreen } from "../feature-mocks";

export const metadata = featureMetadata(
  "agenten",
  "Managed Agenten im AI Gateway: Claude arbeitet nach Zeitplan",
  "Managed Agenten im AI Gateway von Bluebatch: Claude erledigt Aufgaben nach Zeitplan, mit eigenem Limit, freigegebenen Verbindungen und lückenlosem Verlauf.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="agenten"
      name="Agenten"
      h1="Managed Agenten: Claude arbeitet, auch wenn niemand davor sitzt"
      summary={
        <>
          Managed Agenten im AI Gateway von Bluebatch erledigen wiederkehrende Aufgaben mit Claude, nach Zeitplan oder
          auf Knopfdruck. Sie legen Auftrag, Modell und Verbindungen im Portal fest, Bluebatch betreibt die Umgebung.
          Jeder Agent hat ein eigenes Limit, und jeder Lauf steht mit Schritten, Dauer und Kosten im Verlauf.
        </>
      }
      mock={<AgentsScreen />}
      outcomesHeadline="Morgens ist die Vorarbeit schon gemacht"
      outcomes={[
        { icon: Inbox, title: "Der Tag beginnt sortiert", text: "Dringendes steht oben, Antworten liegen als Entwurf bereit. Ihr Team prüft und sendet." },
        { icon: FileSearch, title: "Nichts bleibt liegen", text: "Was jede Woche ansteht, läuft nach Zeitplan, auch im Urlaub und in vollen Wochen." },
        { icon: ListChecks, title: "Kosten mit Deckel", text: "Jeder Agent hat ein eigenes Limit. Sie sehen, was ein Lauf gekostet und gebracht hat." },
      ]}
      stepsHeadline="In vier Schritten zum ersten Agenten"
      steps={[
        { title: "Auftrag schreiben", text: "In normaler Sprache, wie an eine neue Kollegin: was zu tun ist, was nicht und wann die Aufgabe fertig ist." },
        { title: "Verbindungen freigeben", text: "Nur die MCP-Server und Konten, die der Agent braucht, auf Wunsch nur lesend." },
        { title: "Zeitplan und Limit setzen", text: "Zum Beispiel werktags um 7 Uhr, höchstens 20 € im Monat. Von Hand starten geht immer." },
        { title: "Ergebnis ansehen", text: "Antwort, Werkzeugaufrufe, Dauer und Kosten jedes Laufs stehen im Portal." },
      ]}
      aside={<AgentRunScreen />}
      controlHeadline="Was ein Agent darf, legen Sie fest"
      control={[
        {
          title: "Agenten der Organisation und persönliche",
          text: "Agenten der Organisation verwalten Admins. Persönliche Agenten arbeiten mit dem Konto ihrer Person, wenn Sie das erlauben. Prompt und Verlauf bleiben dann privat.",
        },
        {
          title: "Jeder Lauf ist abgeschottet",
          text: "Ein Lauf startet in einem eigenen Container und bekommt einen Schlüssel, der nur für diesen Lauf gilt. Die Zugangsdaten zu Ihren Systemen sieht Claude nicht.",
        },
        {
          title: "Der Verlauf wird gespeichert",
          text: (
            <>
              Anders als beim Chat speichert das Gateway die Inhalte der Läufe, damit Sie sie prüfen können. Mehr dazu unter{" "}
              <InternalLink href="/managed-claude/datenschutz" variant="underline">
                Datenschutz
              </InternalLink>
              .
            </>
          ),
        },
      ]}
      useCasesTeaser="Vom vorbereiteten Posteingang bis zur Wochenübersicht: sechs Aufgaben mit Beispielauftrag."
      offerTeaser="Was Agenten kosten, was wir vorher klären und wie Sie starten."
      articles={[
        { href: "/blog/claude-agenten-einrichten", title: "Claude Agenten einrichten", text: "Anleitung ohne Programmieren, vom Projekt bis zum Zeitplan." },
        { href: "/blog/ki-agenten-beispiele", title: "KI-Agenten Beispiele", text: "Zwölf Use Cases für den Mittelstand." },
        { href: "/blog/claude-managed-agents-aws", title: "Claude Managed Agents auf AWS", text: "Der Entwicklerdienst von Anthropic im Vergleich." },
      ]}
      faqs={[
        {
          question: "Was sind Managed Agenten?",
          answer:
            "Managed Agenten sind Aufgaben, die Claude selbstständig in einer von Bluebatch betriebenen Umgebung erledigt. Sie beschreiben den Auftrag im Portal, das Gateway startet ihn nach Zeitplan und hält jeden Schritt fest. Einen eigenen Server oder eine offene Claude-App brauchen Sie dafür nicht.",
        },
        {
          question: "Ist das dasselbe wie Claude Managed Agents von Anthropic?",
          answer:
            "Nein. Claude Managed Agents ist ein Dienst von Anthropic für Entwickler. Die Agenten im AI Gateway von Bluebatch richten Sie ohne Programmieren im Portal ein, mit denselben Limits und derselben Abrechnung wie für Ihr Team.",
        },
        {
          question: "Kann ein Agent selbst Mails verschicken?",
          answer:
            "Über die Outlook-Anbindung der Agenten nicht. Ein Agent liest Mails und legt Entwürfe an, gesendet wird von einem Menschen. Löschen und Verschieben sind ebenfalls nicht vorgesehen.",
        },
        {
          question: "Startet ein Agent auch, wenn eine Mail eintrifft?",
          answer:
            "Agenten im Gateway starten nach Zeitplan oder von Hand. Soll ein Ereignis wie eine neue Mail den Ablauf auslösen, setzen wir das mit n8n um.",
        },
      ]}
      ctaHeadline="Welche Aufgabe soll Ihr erster Agent übernehmen?"
      ctaText="Bringen Sie eine Aufgabe mit, die jede Woche anfällt. In 30 Minuten zeigen wir, ob ein Agent dafür taugt."
    />
  );
}

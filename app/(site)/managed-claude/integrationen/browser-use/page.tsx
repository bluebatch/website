import { ClipboardPen, FileDown, SearchCheck } from "lucide-react";
import { ClaudeDesktopMock } from "@/components/mockups";
import FeaturePage, { featureMetadata } from "../feature-page";

export const metadata = featureMetadata(
  "browser-use",
  "Browser Use: Claude in Chrome für Unternehmen",
  "Browser Use im AI Gateway von Bluebatch: Claude bedient Chrome mit Ihren Anmeldungen, liest Seiten und füllt Formulare aus, auch in Software ohne Schnittstelle.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="browser-use"
      name="Browser Use"
      h1="Browser Use: Claude in Chrome, auch für Software ohne Schnittstelle"
      summary={
        <>
          Mit Browser Use bedient Claude Google Chrome auf dem Rechner der Person: Seiten öffnen, lesen, klicken und
          Formulare ausfüllen. So arbeitet Claude auch in Kanzlei- und Branchensoftware ohne Schnittstelle. Bluebatch
          liefert die Funktion als Plugin für Claude Desktop über das AI Gateway aus, für Windows und macOS.
        </>
      }
      mock={
        <ClaudeDesktopMock mode="Cowork">
          <ClaudeDesktopMock.Banner>Kanzlei Müller · Private Gateway</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Trag die Daten aus dieser Mail in das Formular im geöffneten Tab ein, aber schick es noch nicht ab.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>Chrome · Tab „Neue Akte“ gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Tool>Chrome · 11 Felder ausgefüllt</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>
              Das Formular ist ausgefüllt und nicht abgeschickt. Das Feld Aktenzeichen ist leer, in der Mail steht keines.
              Bitte prüfen Sie die Angaben.
            </p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      outcomesHeadline="Auch alte Software arbeitet mit"
      outcomes={[
        { icon: SearchCheck, title: "Kein Kopieren von Feld zu Feld", text: "Angaben aus Mails und Dateien landen im Formular, Ihr Team prüft nur noch." },
        { icon: ClipboardPen, title: "Kein Projekt für eine Schnittstelle", text: "Was im Browser läuft, kann Claude oft direkt nutzen, ohne dass der Hersteller etwas liefern muss." },
        { icon: FileDown, title: "Schneller im Bild", text: "Statt sich durch Masken zu klicken, bekommen Sie eine kurze Zusammenfassung." },
      ]}
      stepsHeadline="In vier Schritten startklar"
      steps={[
        { title: "Plugin zuweisen", text: "Bluebatch stellt das Plugin bereit, für alle oder für ausgewählte Personen." },
        { title: "Freigabe festlegen", text: "Im Portal bestimmen Admins, ob Claude vor der Nutzung fragt." },
        { title: "Chrome verbinden", text: "Jede Person schaltet die Verbindung in Chrome einmal selbst ein." },
        { title: "Auftrag geben", text: "In Cowork oder im Code-Tab sagen, was im Browser passieren soll." },
      ]}
      aside={
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.User>Öffne unsere Kanzleisoftware, such die Akte Müller und fass die letzten Einträge zusammen.</ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>Chrome · Akte Müller geöffnet</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Drei Einträge seit Montag: Vollmacht eingegangen, Akteneinsicht beantragt, Frist auf den 15.01. notiert.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      controlHeadline="Ihre Anmeldungen, Ihre Regeln"
      control={[
        { title: "Sie geben den Zugriff frei", text: "Im Plugin „Chrome“ fragt der Browser bei jeder Verbindung nach, ob Claude zugreifen darf." },
        { title: "Ein eigenes Profil für Claude", text: "Claude kann alle offenen Tabs des Profils sehen. Wir empfehlen ein Chrome-Profil nur mit den Anwendungen, die Claude nutzen soll." },
        { title: "Was an Claude geht", text: "Gelesene Seiten und Screenshots gehen als Teil des Gesprächs über das Gateway an Claude, in der EU." },
      ]}
      useCasesTeaser="Formulare, Portale, Kanzleisoftware im Web: sechs Aufgaben mit Beispielauftrag."
      offerTeaser="Was Browser Use kostet, was wir vorher klären und wie Sie starten."
      faqs={[
        {
          question: "Ist das dasselbe wie Claude in Chrome von Anthropic?",
          answer:
            "Nein. Claude in Chrome ist die Browser-Erweiterung von Anthropic. Browser Use von Bluebatch ist ein Plugin für Claude Desktop und läuft über Ihr AI Gateway, mit denselben Limits und derselben Abrechnung wie der Chat.",
        },
        {
          question: "Welche Browser werden unterstützt?",
          answer:
            "Google Chrome, für das geöffnete Chrome mit Ihren Anmeldungen ab Version 144. Edge, Safari und andere Browser werden nicht unterstützt.",
        },
        {
          question: "Muss eine Erweiterung in Chrome installiert werden?",
          answer:
            "Für das Plugin „Chrome“ nicht. Für Windows gibt es zusätzlich das Plugin „Browser MCP“ mit einer Erweiterung, die nur einmal freigegeben wird. Deren Hersteller erhält eine Nutzungsstatistik in den USA, nach unserer Prüfung ohne Adressen, Seiteninhalte und Eingaben. Für Berufsgeheimnisträger ist deshalb das Plugin „Chrome“ die erste Wahl.",
        },
        {
          question: "Wann ist ein MCP-Server besser?",
          answer:
            "Wenn die Anwendung eine Schnittstelle hat. Ein MCP-Server ist schneller und bricht nicht, wenn sich die Oberfläche ändert. Browser Use ist der Weg für alles, was nur im Browser erreichbar ist.",
        },
      ]}
      ctaHeadline="Klappt das auch mit Ihrer Software?"
      ctaText="Zeigen Sie uns die Webanwendung. In 30 Minuten probieren wir gemeinsam aus, was Claude darin übernehmen kann."
    />
  );
}

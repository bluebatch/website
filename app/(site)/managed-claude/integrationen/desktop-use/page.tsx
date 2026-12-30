import { FileSpreadsheet, FolderSearch, Repeat } from "lucide-react";
import { ClaudeDesktopMock } from "@/components/mockups";
import FeaturePage, { featureMetadata } from "../feature-page";

export const metadata = featureMetadata(
  "desktop-use",
  "Desktop Use: Claude übernimmt Arbeit am Rechner",
  "Desktop Use mit dem AI Gateway von Bluebatch: Claude nimmt Ihrem Team Handarbeit am Rechner ab, vom Sortieren der Ablage bis zur fertigen Liste.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="desktop-use"
      name="Desktop Use"
      h1="Desktop Use: Claude nimmt Ihnen Handarbeit am Rechner ab"
      summary={
        <>
          Mit Desktop Use erledigt Claude Arbeit direkt am Rechner, statt nur Tipps dafür zu geben. Ihr Team beschreibt,
          was am Ende da sein soll, etwa eine sortierte Ablage oder eine fertige Liste. Bluebatch hat dafür Lösungen rund um
          das AI Gateway und wählt mit Ihnen die passende aus.
        </>
      }
      mock={
        <ClaudeDesktopMock mode="Cowork">
          <ClaudeDesktopMock.Banner>Kanzlei Müller · Private Gateway</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Im Ordner Rechnungen 2026 liegen PDFs mit wirren Namen. Benenne sie nach Datum und Lieferant um und mach mir
            eine Liste mit den Beträgen.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>38 PDFs gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Tool>36 Dateien umbenannt</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>
              36 Dateien sind umbenannt, die Liste liegt im selben Ordner. Zwei PDFs habe ich nicht angefasst, weil dort
              kein Lieferant zu erkennen ist.
            </p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      outcomesHeadline="Mehr Zeit für die eigentliche Arbeit"
      outcomes={[
        { icon: FolderSearch, title: "Ergebnis statt Anleitung", text: "Claude erklärt nicht nur, wie es geht. Am Ende liegt die fertige Datei da." },
        { icon: FileSpreadsheet, title: "Weniger Abtippen", text: "Was in Dokumenten steht, muss niemand mehr von Hand in eine Tabelle übertragen." },
        { icon: Repeat, title: "Eine Ablage, die alle verstehen", text: "Dateien heißen einheitlich und liegen dort, wo das Team sie sucht." },
      ]}
      stepsHeadline="So arbeiten Sie damit"
      steps={[
        { title: "Ergebnis beschreiben", text: "Sie sagen in normaler Sprache, was am Ende da sein soll." },
        { title: "Claude arbeiten lassen", text: "Claude geht die Dateien durch und erledigt die einzelnen Schritte." },
        { title: "Freigeben", text: "Wo ein Mensch zustimmen soll, haben Sie vorher festgelegt." },
        { title: "Prüfen", text: "Claude meldet, was erledigt ist und was offen bleibt." },
      ]}
      aside={
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.User>Welche Verträge in diesem Ordner laufen bis März aus?</ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>24 Verträge gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Drei Verträge enden bis März. Ich habe sie mit Kündigungsfrist in eine Liste geschrieben.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      controlHeadline="Sie bestimmen, wie weit Claude geht"
      control={[
        { title: "Nur für ausgewählte Personen", text: "Sie entscheiden, wer Desktop Use bekommt. Ein kleiner Kreis reicht für den Anfang." },
        { title: "Mit klaren Regeln", text: "Vor dem Start legen wir gemeinsam fest, was Claude darf und wo ein Mensch zustimmt." },
        { title: "Claude in der EU", text: "Was Claude für die Aufgabe liest, geht über das AI Gateway an das Modell bei AWS Bedrock in der EU." },
      ]}
      useCasesTeaser="Rechnungen, Verträge, Ablage: sechs Handarbeiten, die Claude übernehmen kann."
      offerTeaser="Was Desktop Use kostet, was wir vorher klären und wie Sie starten."
      articles={[
        { href: "/blog/claude-cowork-bedrock-dsgvo", title: "Claude Cowork über Bedrock", text: "Was DSGVO-konform geht und was fehlt." },
      ]}
      faqs={[
        {
          question: "Was ist Desktop Use?",
          answer:
            "Desktop Use heißt, dass Claude Aufgaben direkt am Rechner erledigt, statt nur im Chat zu antworten. Sie beschreiben das Ergebnis, Claude arbeitet darauf hin und meldet, was erledigt ist und was offen bleibt.",
        },
        {
          question: "Wie funktioniert das bei uns technisch?",
          answer:
            "Das hängt von Ihren Rechnern und Ihrer Software ab. Im Gespräch sehen wir uns Ihre Aufgabe an, sagen Ihnen, ob und wie sie sich lösen lässt, und nennen auch die Grenzen.",
        },
        {
          question: "Was ist der Unterschied zu Browser Use?",
          answer: "Desktop Use ist für Arbeit mit Dateien und Dokumenten auf dem Rechner gedacht. Browser Use ist für Anwendungen gedacht, die im Browser laufen.",
        },
        {
          question: "Kann dabei etwas schiefgehen?",
          answer:
            "Ja, wie bei jeder Arbeit an echten Dateien. Deshalb starten wir mit einer überschaubaren Aufgabe, legen Freigaben fest und arbeiten nur mit Ordnern, von denen es eine Sicherung gibt.",
        },
      ]}
      ctaHeadline="Welche Handarbeit soll Claude übernehmen?"
      ctaText="Beschreiben Sie uns eine Aufgabe, die am Rechner Zeit frisst. In 30 Minuten sagen wir Ihnen, was damit möglich ist."
    />
  );
}

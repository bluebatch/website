import { LayoutDashboard, Presentation, SquareMousePointer } from "lucide-react";
import { ClaudeDesktopMock } from "@/components/mockups";
import FeaturePage, { featureMetadata } from "../feature-page";
import { DesignScreen } from "../feature-mocks";

export const metadata = featureMetadata(
  "open-design",
  "Open Design: mit Claude im eigenen Design entwerfen",
  "Open Design mit dem AI Gateway von Bluebatch: Ihr Team kommt mit Claude schneller zu Entwürfen, Folien und Dashboards, die nach Ihrem Unternehmen aussehen.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="open-design"
      name="Open Design"
      h1="Open Design: mit Claude entwerfen, im Design Ihres Hauses"
      summary={
        <>
          Mit Open Design kommt Ihr Team im Gespräch mit Claude zu Entwürfen, Präsentationen und Dashboards, die nach Ihrem
          Unternehmen aussehen. Aus einer Idee wird etwas, das man zeigen und besprechen kann. Bluebatch hat dafür Lösungen
          rund um das AI Gateway und findet mit Ihnen die passende.
        </>
      }
      mock={<DesignScreen />}
      outcomesHeadline="Schneller von der Idee zum Entwurf"
      outcomes={[
        { icon: SquareMousePointer, title: "Zeigen statt beschreiben", text: "Ein erster Entwurf klärt in Minuten, worüber man sonst in mehreren Runden spricht." },
        { icon: Presentation, title: "Sieht nach Ihnen aus", text: "Entwürfe orientieren sich an Ihren Farben, Schriften und Bausteinen statt an einer Standardvorlage." },
        { icon: LayoutDashboard, title: "Entlastung für Ihr Design", text: "Fachabteilungen bereiten erste Fassungen selbst vor, das Design konzentriert sich auf das Wichtige." },
      ]}
      stepsHeadline="Von der Idee zum Entwurf"
      steps={[
        { title: "Vorgaben sammeln", text: "Logo, Farben und Schriften reichen für den Anfang." },
        { title: "Idee beschreiben", text: "Sie sagen, was entstehen soll und für wen." },
        { title: "Im Gespräch verfeinern", text: "Sie nennen Änderungen, bis der Entwurf passt." },
        { title: "Prüfen und nutzen", text: "Ein Mensch gibt frei, dann geht der Entwurf ins Team." },
      ]}
      aside={
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.User>Mach aus dem Quartalsbericht acht Folien in unserem Design.</ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>Bericht gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Tool>8 Folien angelegt</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Die Folien sind fertig. Auf Folie 5 fehlt die Zahl für September, sie steht nicht im Bericht.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      controlHeadline="Ihre Marke bleibt in Ihrer Hand"
      control={[
        { title: "Ihre Vorgaben zählen", text: "Farben, Schriften und Bausteine geben Sie vor. Daran richten sich die Entwürfe aus." },
        { title: "Ein Mensch gibt frei", text: "Entwürfe sind ein Anfang. Was nach außen geht, entscheiden Sie." },
        { title: "Passend zu Ihrem Haus", text: "Welche Lösung zu Ihren Daten und Abläufen passt, klären wir vor der Einrichtung mit Ihnen." },
      ]}
      useCasesTeaser="Folien, Webseiten, Dashboards: sechs Entwürfe, die im Gespräch entstehen."
      offerTeaser="Was Open Design kostet, was wir vorher klären und wie Sie starten."
      articles={[
        { href: "/blog/ki-praesentation-erstellen", title: "KI-Präsentation erstellen", text: "In sechs Schritten zu Folien im Firmendesign." },
      ]}
      faqs={[
        {
          question: "Was kann ich mit Open Design erreichen?",
          answer:
            "Sie kommen schneller zu einem ersten Entwurf, etwa für eine Webseite, eine Präsentation oder ein Dashboard. Statt eine Idee lange zu beschreiben, zeigen Sie dem Team etwas, das bereits nach Ihrem Unternehmen aussieht.",
        },
        {
          question: "Ist das dasselbe wie Claude Design?",
          answer:
            "Nein. Claude Design ist ein Produkt von Anthropic und im Private Claude AI Gateway nicht enthalten. Für ähnliche Aufgaben finden wir mit Ihnen eine Lösung, die zu Ihrem Haus passt.",
        },
        {
          question: "Brauchen wir ein fertiges Design System?",
          answer: "Nein. Ein Logo, Ihre Farben und Schriften reichen für den Anfang. Liegt schon ein Design System vor, nutzen wir es als Grundlage.",
        },
        {
          question: "Ersetzt das eine Designerin oder einen Designer?",
          answer: "Nein. Open Design beschleunigt erste Entwürfe und interne Unterlagen. Über Marke und wichtige Oberflächen entscheidet weiter ein Mensch mit Designerfahrung.",
        },
      ]}
      ctaHeadline="Was möchten Sie als Nächstes entwerfen?"
      ctaText="Bringen Sie eine Idee mit. In 30 Minuten besprechen wir, was damit möglich ist und welcher Weg zu Ihnen passt."
    />
  );
}

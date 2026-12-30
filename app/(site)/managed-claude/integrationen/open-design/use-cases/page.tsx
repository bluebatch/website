import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "open-design/use-cases",
  "Open Design: Use Cases für Folien, Web und Dashboards",
  "Sechs Use Cases für Open Design mit Claude: Präsentationen, Webseiten, Dashboards und Unterlagen im eigenen Design. Mit Beispielaufträgen und ehrlichen Grenzen.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="open-design"
      name="Open Design"
      h1="Was Sie mit Open Design entwerfen können"
      summary="Open Design hilft, wenn aus einer Idee schnell etwas Sichtbares werden soll. Ihr Team beschreibt im Gespräch mit Claude, was es braucht, und bekommt einen Entwurf im Stil des Hauses. Hier stehen sechs Use Cases von der Präsentation bis zum Dashboard, jeweils mit einem Beispielauftrag."
      casesHeadline="Sechs Entwürfe aus dem Büroalltag"
      cases={[
        {
          title: "Präsentation aus einem Bericht",
          text: "Aus vielen Seiten Text werden Folien mit einer Aussage je Folie.",
          prompt: "Mach aus dem Quartalsbericht acht Folien in unserem Design.",
        },
        {
          title: "Erste Fassung einer Webseite",
          text: "Das Team spricht über einen Entwurf statt über eine Beschreibung.",
          prompt: "Entwirf eine Startseite für unser Kundenportal, oben die offenen Aufträge.",
        },
        {
          title: "Dashboard für Kennzahlen",
          text: "Zahlen aus einer Tabelle werden zu einer Seite, die man auf einen Blick versteht.",
          prompt: "Zeig Umsatz, offene Angebote und Reklamationen je Monat auf einer Seite.",
        },
        {
          title: "Unterlage für einen Termin",
          text: "Eine Seite mit den wichtigsten Punkten, die nach Ihrem Unternehmen aussieht.",
          prompt: "Erstelle eine Seite für das Gespräch mit der Müller GmbH: Angebot, Zeitplan, nächste Schritte.",
        },
        {
          title: "Varianten vergleichen",
          text: "Zwei oder drei Richtungen nebeneinander machen die Entscheidung leichter.",
          prompt: "Zeig mir drei Varianten für den Kopf der Seite: ruhig, kräftig, mit Bild.",
        },
        {
          title: "Internes Werkzeug skizzieren",
          text: "Fachabteilungen zeigen, was sie brauchen, bevor jemand programmiert.",
          prompt: "Skizziere ein Formular für Urlaubsanträge mit Freigabe durch die Teamleitung.",
        },
      ]}
      limits={[
        { title: "Die Marke neu erfinden", text: "Dafür braucht es Menschen mit Designerfahrung. Open Design arbeitet mit Vorgaben, die es schon gibt." },
        { title: "Fertige Software liefern", text: "Ein Entwurf zeigt, wie etwas aussehen soll. Bauen und Testen sind eigene Schritte." },
        { title: "Ungeprüft veröffentlichen", text: "Zahlen, Texte und Bildrechte prüft ein Mensch, bevor etwas nach außen geht." },
      ]}
      faqs={[
        { question: "Womit fangen wir am besten an?", answer: "Mit einer Unterlage, die Sie ohnehin bald brauchen, zum Beispiel Folien für die nächste Besprechung. So sehen Sie den Nutzen an einem echten Beispiel." },
        { question: "Brauchen wir dafür Designkenntnisse?", answer: "Für erste Entwürfe nicht. Sie beschreiben in normaler Sprache, was Sie brauchen, und sagen, was anders werden soll." },
        { question: "Woher kennt Claude unseren Stil?", answer: "Sie geben Farben, Schriften, Logo und Beispiele vor. Je klarer die Vorgaben sind, desto näher liegt der erste Entwurf." },
      ]}
      ctaHeadline="Was wollen Sie als Nächstes zeigen?"
      ctaText="Bringen Sie eine Idee mit. In 30 Minuten besprechen wir, was damit möglich ist."
    />
  );
}

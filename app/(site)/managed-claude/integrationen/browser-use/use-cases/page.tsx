import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "browser-use/use-cases",
  "Browser Use: Use Cases für Portale und Formulare",
  "Sechs Use Cases für Browser Use mit Claude: Formulare ausfüllen, Akten nachsehen, Unterlagen aus Portalen holen. Mit Beispielaufträgen und Fällen für andere Wege.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="browser-use"
      name="Browser Use"
      h1="Was Claude im Browser für Sie erledigen kann"
      summary="Browser Use passt zu Aufgaben in Webanwendungen, die keine Schnittstelle haben. Claude liest Seiten, überträgt Angaben in Formulare und holt Unterlagen aus Portalen, mit der Anmeldung der jeweiligen Person. Hier finden Sie sechs Use Cases mit Beispielaufträgen und die Fälle, in denen ein anderer Weg besser ist."
      casesHeadline="Sechs Aufgaben in Webanwendungen"
      cases={[
        {
          title: "Formulare ausfüllen",
          text: "Angaben aus einer Mail oder Datei landen in den richtigen Feldern. Abschicken können Sie selbst.",
          prompt: "Trag die Daten aus dieser Mail in das Formular im geöffneten Tab ein, aber schick es noch nicht ab.",
        },
        {
          title: "In der Akte nachsehen",
          text: "Claude öffnet den Vorgang in Ihrer Kanzlei- oder Branchensoftware und fasst zusammen, was neu ist.",
          prompt: "Such die Akte Müller und fass die letzten Einträge zusammen.",
        },
        {
          title: "Unterlagen aus Portalen holen",
          text: "Das richtige Dokument ist gefunden und heruntergeladen, ohne dass sich jemand durch Menüs klickt.",
          prompt: "Lade im Lieferantenportal die Rechnungen vom November herunter.",
        },
        {
          title: "Listen übernehmen",
          text: "Was eine Anwendung nur auf dem Bildschirm zeigt, steht danach in einer Tabelle.",
          prompt: "Übertrage die Auftragsliste auf dieser Seite in eine Tabelle mit Nummer, Kunde und Datum.",
        },
        {
          title: "Einträge kontrollieren",
          text: "Claude vergleicht, was im System steht, mit Ihrer Vorlage und nennt Abweichungen.",
          prompt: "Vergleiche die Stammdaten in diesem Tab mit der Liste und nenne mir die Unterschiede.",
        },
        {
          title: "Angebote vergleichen",
          text: "Preise und Bedingungen von mehreren Seiten stehen nebeneinander.",
          prompt: "Vergleiche die drei geöffneten Angebote nach Preis, Lieferzeit und Mindestmenge.",
        },
      ]}
      limits={[
        { title: "Die Anwendung hat eine Schnittstelle", text: "Dann ist ein MCP-Server schneller und bricht nicht, wenn sich die Oberfläche ändert." },
        { title: "Verbindlich absenden oder bezahlen", text: "Solche Schritte sollte immer ein Mensch auslösen. Claude bereitet sie vor." },
        { title: "Dateien auf dem Rechner bearbeiten", text: "Dafür ist Desktop Use gedacht." },
      ]}
      faqs={[
        { question: "Klappt das mit jeder Webseite?", answer: "Nicht mit jeder gleich gut. Am besten probieren wir es an Ihrer Anwendung aus, bevor Sie sich entscheiden." },
        { question: "Sieht Claude dabei meine anderen Tabs?", answer: "Claude kann alle offenen Tabs des Profils sehen. Wir empfehlen deshalb ein eigenes Chrome-Profil nur mit den Anwendungen, die Claude nutzen soll." },
        { question: "Dürfen wir fremde Portale so bedienen?", answer: "Das steht in den Nutzungsbedingungen des jeweiligen Portals. Prüfen Sie das, bevor Sie Abläufe automatisieren." },
      ]}
      ctaHeadline="Welche Webanwendung kostet Sie die meisten Klicks?"
      ctaText="Zeigen Sie sie uns. In 30 Minuten probieren wir aus, was Claude darin übernehmen kann."
    />
  );
}

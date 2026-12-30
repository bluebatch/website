import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "desktop-use/use-cases",
  "Desktop Use: Use Cases für Dateien und Ablage",
  "Sechs Use Cases für Desktop Use mit Claude: Rechnungen benennen, Verträge auflisten, Ablage ordnen und mehr. Mit Beispielaufträgen und Fällen, die besser anders laufen.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="desktop-use"
      name="Desktop Use"
      h1="Welche Handarbeit Claude am Rechner übernehmen kann"
      summary="Desktop Use hilft bei Arbeit, die nicht schwer ist, aber viele Klicks kostet: Dateien benennen, Angaben sammeln, Ordner sortieren. Sie beschreiben das Ergebnis, Claude erledigt die Schritte und meldet, was offen bleibt. Hier finden Sie sechs Use Cases aus dem Büroalltag, jeweils mit einem Beispielauftrag."
      casesHeadline="Sechs Handarbeiten, die Sie abgeben können"
      cases={[
        {
          title: "Rechnungen einheitlich benennen",
          text: "Aus „Scan_0043.pdf“ wird ein Name mit Datum und Lieferant. Unklare Fälle bleiben liegen und werden gemeldet.",
          prompt: "Benenne die PDFs im Ordner Rechnungen 2026 nach Datum und Lieferant um.",
        },
        {
          title: "Vertragsliste anlegen",
          text: "Laufzeiten und Kündigungsfristen aus vielen Verträgen stehen danach in einer Tabelle.",
          prompt: "Lies alle Verträge in diesem Ordner und erstelle eine Liste mit Laufzeit und Kündigungsfrist.",
        },
        {
          title: "Ablage sortieren",
          text: "Dateien kommen in die richtigen Unterordner, nach Regeln, die Sie vorgeben.",
          prompt: "Sortiere den Ordner Eingang nach Kunde und Jahr. Zeig mir den Plan, bevor du etwas verschiebst.",
        },
        {
          title: "Doppelte Dateien finden",
          text: "Claude listet auf, was mehrfach vorhanden ist. Gelöscht wird erst, wenn Sie zustimmen.",
          prompt: "Welche Dateien liegen in diesen beiden Ordnern doppelt? Nur auflisten, nichts löschen.",
        },
        {
          title: "Angaben zusammentragen",
          text: "Beträge, Namen oder Daten aus vielen Dokumenten landen in einer Liste.",
          prompt: "Trage aus allen Lieferscheinen vom November Artikel, Menge und Datum in eine Tabelle ein.",
        },
        {
          title: "Berichte zusammenführen",
          text: "Aus mehreren Teilberichten wird ein Dokument mit gleichem Aufbau.",
          prompt: "Füge die vier Monatsberichte zu einem Quartalsbericht zusammen und markiere Widersprüche.",
        },
      ]}
      limits={[
        { title: "Webanwendungen bedienen", text: "Läuft die Aufgabe im Browser, ist Browser Use der richtige Weg." },
        { title: "Ohne Sicherung arbeiten", text: "Claude arbeitet an echten Dateien. Ordner ohne Sicherung sind dafür nicht geeignet." },
        { title: "Jede Nacht von selbst", text: "Für wiederkehrende Aufgaben ohne Anstoß gibt es Agenten." },
      ]}
      faqs={[
        { question: "Womit fangen wir am besten an?", answer: "Mit einem überschaubaren Ordner, von dem es eine Kopie gibt. So sehen Sie schnell, wie Claude arbeitet, und es kann nichts verloren gehen." },
        { question: "Fragt Claude vorher nach?", answer: "Das legen Sie fest. Für den Anfang empfehlen wir, dass Claude erst den Plan zeigt und dann arbeitet." },
        { question: "Was passiert mit unklaren Fällen?", answer: "Schreiben Sie in den Auftrag, dass Claude sie liegen lassen und melden soll. Dann entscheiden Sie." },
      ]}
      ctaHeadline="Welcher Ordner wartet schon lange?"
      ctaText="Erzählen Sie uns davon. In 30 Minuten sagen wir Ihnen, was Claude davon übernehmen kann."
    />
  );
}

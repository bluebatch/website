import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "wissen/angebot",
  "Wissens-MCP kaufen: Angebot und Preise",
  "Gemeinsames Wissen für Claude im Unternehmen: 1.500 € Einrichtung des AI Gateways, Nutzung nach Verbrauch ohne Lizenz pro Kopf, Angebot mit Festpreis nach drei Tagen.",
);

export default function Page() {
  return (
    <OfferPage
      slug="wissen"
      name="Wissens-MCP"
      h1="Wissens-MCP für Ihr Team: Angebot und Preise"
      summary="Den Wissens-MCP bekommen Sie mit dem Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Wie viel Hilfe Sie beim Aufbau des Wissens brauchen, klären wir vorab und nennen einen Festpreis."
      extra={{
        title: "Aufbau des Wissens",
        text: "Sie laden Dokumente selbst hoch, oder wir bauen Struktur und erste Seiten mit Ihnen auf. Den Aufwand schätzen wir vorab.",
        price: "nach Aufwand",
        href: "/contact",
        linkLabel: "Aufbau anfragen",
      }}
      clarify={[
        { title: "Welches Wissen?", text: "Welche Fragen Ihr Team stellt und in welchen Dokumenten die Antworten heute stehen." },
        { title: "Welche Bereiche?", text: "Was alle sehen dürfen und was nur einzelne Personen angeht." },
        { title: "Wer prüft?", text: "Wer Vorschläge freigibt und Seiten aktuell hält." },
      ]}
      faqs={[
        { question: "Zahlen wir für jede Person?", answer: "Nein. Es gibt keine Lizenz pro Kopf. Sie zahlen, was Ihr Team an Modellkosten verbraucht." },
        { question: "Müssen wir vorher alles aufräumen?", answer: "Nein. Fangen Sie mit wenigen guten Dokumenten an. Claude macht daraus Vorschläge, die Sie prüfen." },
        { question: "Was passiert mit dem Wissen, wenn wir es löschen?", answer: "Gelöschte Seiten liegen 30 Tage im Papierkorb. Verlangt es der Datenschutz, löschen Sie sofort und endgültig." },
      ]}
      ctaHeadline="Soll Claude Ihr Haus kennen?"
      ctaText="In 30 Minuten klären wir, welches Wissen zuerst hinein soll. Drei Tage später haben Sie ein Angebot."
    />
  );
}

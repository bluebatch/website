import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "desktop-use/angebot",
  "Desktop Use kaufen: Angebot und Preise",
  "Desktop Use mit Claude für Ihr Team: 1.500 € Einrichtung des AI Gateways, Nutzung nach Verbrauch ohne Lizenz pro Kopf, passende Lösung und Festpreis nach dem Gespräch.",
);

export default function Page() {
  return (
    <OfferPage
      slug="desktop-use"
      name="Desktop Use"
      h1="Desktop Use für Ihr Team: Angebot und Preise"
      summary="Desktop Use bekommen Sie zusammen mit dem Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Welche Lösung zu Ihren Rechnern passt, klären wir im Gespräch und nennen dann einen Festpreis."
      extra={{
        title: "Passende Lösung",
        text: "Welcher Weg zu Aufgabe und Rechnern passt, sehen wir uns gemeinsam an. Den Aufwand nennen wir vorab.",
        price: "nach Aufwand",
        href: "/contact",
        linkLabel: "Desktop Use anfragen",
      }}
      clarify={[
        { title: "Welche Aufgabe?", text: "Was am Rechner Zeit kostet und wie das Ergebnis aussehen soll." },
        { title: "Welche Rechner?", text: "Mit welchem Betriebssystem und welchen Programmen Ihr Team arbeitet." },
        { title: "Welche Regeln?", text: "Wo Claude selbst arbeiten darf und wo ein Mensch zustimmt." },
      ]}
      faqs={[
        { question: "Geht das auf unseren Rechnern?", answer: "Das hängt vom Betriebssystem und Ihren Vorgaben ab. Wir prüfen es, bevor Sie etwas bezahlen, und sagen auch, wenn es nicht passt." },
        { question: "Müssen alle Desktop Use bekommen?", answer: "Nein. Fangen Sie mit wenigen Personen an, bei denen viel Handarbeit anfällt." },
        { question: "Welche laufenden Kosten entstehen?", answer: "Die Modellkosten nach Verbrauch. Viele und lange Dokumente kosten mehr als kurze. Ihr Limit in Euro setzen Sie selbst." },
      ]}
      ctaHeadline="Handarbeit abgeben?"
      ctaText="In 30 Minuten sehen wir uns Ihre Aufgabe an. Drei Tage später haben Sie ein Angebot."
    />
  );
}

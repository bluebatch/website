import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "open-design/angebot",
  "Open Design kaufen: Angebot und Preise",
  "Open Design mit Claude für Ihr Team: 1.500 € Einrichtung des AI Gateways, Nutzung nach Verbrauch ohne Lizenz pro Kopf, passende Lösung und Festpreis nach dem Gespräch.",
);

export default function Page() {
  return (
    <OfferPage
      slug="open-design"
      name="Open Design"
      h1="Open Design für Ihr Team: Angebot und Preise"
      summary="Open Design bekommen Sie zusammen mit dem Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Welche Lösung zu Ihrem Design und Ihren Abläufen passt, klären wir im Gespräch und nennen dann einen Festpreis."
      extra={{
        title: "Passende Lösung",
        text: "Wie Ihre Vorgaben hineinkommen und wer damit arbeitet, planen wir gemeinsam. Den Aufwand nennen wir vorab.",
        price: "nach Aufwand",
        href: "/contact",
        linkLabel: "Open Design anfragen",
      }}
      clarify={[
        { title: "Was soll entstehen?", text: "Folien, Webseiten, Dashboards oder etwas anderes, und wie oft Sie es brauchen." },
        { title: "Welche Vorgaben gibt es?", text: "Ob ein Design System vorliegt oder ob Logo, Farben und Schriften der Anfang sind." },
        { title: "Wer gibt frei?", text: "Wer entwirft und wer entscheidet, was nach außen geht." },
      ]}
      faqs={[
        { question: "Müssen wir vorher ein Design System kaufen?", answer: "Nein. Logo, Farben und Schriften reichen für den Anfang. Liegt schon ein Design System vor, nutzen wir es." },
        { question: "Welche laufenden Kosten entstehen?", answer: "Die Modellkosten nach Verbrauch. Viele Änderungsrunden kosten mehr als ein klarer erster Auftrag. Ihr Limit in Euro setzen Sie selbst." },
        { question: "Können wir ein Beispiel sehen?", answer: "Ja. Bringen Sie Logo und eine Idee ins Gespräch mit, dann reden wir über etwas Konkretes." },
      ]}
      ctaHeadline="Entwürfe schneller auf dem Tisch?"
      ctaText="In 30 Minuten klären wir, was Sie brauchen. Drei Tage später haben Sie ein Angebot."
    />
  );
}

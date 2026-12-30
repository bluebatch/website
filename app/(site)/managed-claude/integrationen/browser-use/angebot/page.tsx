import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "browser-use/angebot",
  "Browser Use kaufen: Angebot und Preise",
  "Browser Use mit Claude in Chrome für Unternehmen: 1.500 € Einrichtung des AI Gateways, Nutzung nach Verbrauch ohne Lizenz pro Kopf, Angebot nach drei Tagen.",
);

export default function Page() {
  return (
    <OfferPage
      slug="browser-use"
      name="Browser Use"
      h1="Browser Use für Ihr Unternehmen: Angebot und Preise"
      summary="Browser Use bekommen Sie als Plugin über das Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Ob Ihre Webanwendung mitspielt, probieren wir vorher aus. Das Angebot kommt innerhalb von drei Tagen."
      extra={{
        title: "Ihre Abläufe",
        text: "Soll Claude einen festen Ablauf in Ihrer Anwendung beherrschen, bauen wir dafür ein eigenes Plugin.",
        price: "ab 2.500 €",
        href: "/managed-claude/integrationen/plugin-entwicklung",
        linkLabel: "Eigenes Plugin bauen lassen",
      }}
      clarify={[
        { title: "Welche Anwendung?", text: "In welcher Webanwendung Claude arbeiten soll und ob sie eine Schnittstelle hat." },
        { title: "Welche Schritte?", text: "Was Claude selbst tun darf und was ein Mensch auslöst." },
        { title: "Welcher Browser?", text: "Ob Ihr Team Google Chrome nutzt. Andere Browser werden nicht unterstützt." },
      ]}
      faqs={[
        { question: "Brauchen wir ein Claude-Abo?", answer: "Nein. Browser Use läuft über Ihr AI Gateway, mit denselben Limits und derselben Abrechnung wie der Chat." },
        { question: "Kostet Browser Use mehr als der Chat?", answer: "Es gibt keinen eigenen Tarif, aber Claude liest dabei ganze Seiten. Eine Aufgabe im Browser verbraucht deshalb meist mehr als eine kurze Frage." },
        { question: "Können wir es vorher testen?", answer: "Ja. Bringen Sie Ihre Webanwendung ins Gespräch mit, dann sehen Sie gleich, was geht und was nicht." },
      ]}
      ctaHeadline="Browser Use an Ihrer Software sehen?"
      ctaText="In 30 Minuten probieren wir es aus. Drei Tage später haben Sie ein Angebot."
    />
  );
}

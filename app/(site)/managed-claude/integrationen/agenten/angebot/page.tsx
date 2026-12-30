import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "agenten/angebot",
  "Managed Agenten kaufen: Angebot und Preise",
  "Managed Agenten mit Claude für Ihr Unternehmen: 1.500 € Einrichtung des AI Gateways, Nutzung nach Verbrauch mit eigenem Limit je Agent, Angebot nach drei Tagen.",
);

export default function Page() {
  return (
    <OfferPage
      slug="agenten"
      name="Agenten"
      h1="Managed Agenten für Ihr Unternehmen: Angebot und Preise"
      summary="Managed Agenten laufen im Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Jeder Agent bekommt ein eigenes Limit in Euro. Nach einem Gespräch erhalten Sie innerhalb von drei Tagen ein Angebot."
      extra={{
        title: "Ihr Agent",
        text: "Einfache Aufgaben legen Sie selbst im Portal an. Sollen wir den Agenten bauen, schätzen wir den Aufwand vorab.",
        price: "nach Aufwand",
        href: "/contact",
        linkLabel: "Agenten anfragen",
      }}
      clarify={[
        { title: "Welche Aufgabe?", text: "Was heute jemand von Hand macht, wie oft und wie lange das dauert." },
        { title: "Welche Systeme?", text: "Ob Outlook reicht oder ob der Agent auf weitere Programme zugreifen soll." },
        { title: "Welches Limit?", text: "Was ein Lauf höchstens kosten darf und wer das Ergebnis prüft." },
      ]}
      faqs={[
        { question: "Was kostet ein Lauf?", answer: "Das hängt davon ab, wie viel der Agent liest und schreibt und welches Modell er nutzt. Im Angebot steht eine Schätzung, im Portal sehen Sie danach die tatsächlichen Kosten je Lauf." },
        { question: "Kann ein Agent unser Budget sprengen?", answer: "Sie setzen je Agent ein Limit in Euro. Ist es erreicht, lehnt das Gateway weitere Anfragen ab." },
        { question: "Brauchen wir Programmierer?", answer: "Nein. Der Auftrag wird in normaler Sprache geschrieben. Hilfe von uns brauchen Sie erst, wenn mehrere Systeme zusammenspielen sollen." },
      ]}
      ctaHeadline="Bereit für den ersten Agenten?"
      ctaText="In 30 Minuten klären wir Aufgabe, Systeme und Limit. Drei Tage später haben Sie ein Angebot."
    />
  );
}

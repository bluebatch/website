import { featureMetadata } from "../../feature-page";
import OfferPage from "../../offer-page";

export const metadata = featureMetadata(
  "lokale-mcp-server/angebot",
  "Lokale MCP-Server kaufen: Angebot und Preise",
  "Laufwerke und Fachsoftware an Claude anbinden: 1.500 € Einrichtung des AI Gateways, eigene MCP-Server und Plugins ab 2.500 €, Angebot mit Festpreis nach drei Tagen.",
);

export default function Page() {
  return (
    <OfferPage
      slug="lokale-mcp-server"
      name="Lokale MCP-Server"
      h1="Lokale MCP-Server für Ihr Haus: Angebot und Preise"
      summary="Lokale MCP-Server verteilen Sie über das Private Claude AI Gateway von Bluebatch. Die Einrichtung des Gateways kostet einmalig 1.500 €, danach zahlen Sie die Modellkosten nach Verbrauch. Gibt es für Ihre Software noch keinen Server, bauen wir ihn ab 2.500 €. Den Festpreis nennen wir vorab im Angebot."
      extra={{
        title: "Eigener Server",
        text: "Für Software ohne fertigen MCP-Server. Vorher prüfen wir, ob es schon einen passenden gibt.",
        price: "ab 2.500 €",
        href: "/managed-claude/integrationen/plugin-entwicklung",
        linkLabel: "Zur Plugin-Entwicklung",
      }}
      clarify={[
        { title: "Welches System?", text: "Welche Software oder welches Laufwerk Claude erreichen soll und wie man heute darauf zugreift." },
        { title: "Lesen oder schreiben?", text: "Ob Claude nur nachschlagen oder auch etwas eintragen soll." },
        { title: "Welche Personen?", text: "Wer den Server bekommt und welche Rechner das Team nutzt." },
      ]}
      faqs={[
        { question: "Was kostet ein fertiger Server?", answer: "Viele MCP-Server sind kostenlos. Dann zahlen Sie nur, was wir für Prüfung und Einrichtung vorab im Angebot nennen." },
        { question: "Wie lange dauert ein eigener Server?", answer: "Das hängt von der Schnittstelle Ihrer Software ab. Nach dem Gespräch nennen wir Ihnen Umfang und Festpreis." },
        { question: "Brauchen wir zusätzlich eine Softwareverteilung?", answer: "Nein. Claude Desktop holt sich den Server über das Gateway, auch bei Aktualisierungen." },
      ]}
      ctaHeadline="Welches System soll Claude erreichen?"
      ctaText="In 30 Minuten klären wir, ob es schon einen Server gibt. Drei Tage später haben Sie ein Angebot."
    />
  );
}

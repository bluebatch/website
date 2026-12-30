import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "wissen/use-cases",
  "Wissens-MCP: Use Cases für Teams und Kanzleien",
  "Sechs Use Cases für den Wissens-MCP: Kundenwissen, Einarbeitung, Urlaubsvertretung, Abläufe und Entscheidungen. Mit Beispielfragen an Claude und klaren Grenzen.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="wissen"
      name="Wissens-MCP"
      h1="Was Ihr Team mit gemeinsamem Wissen in Claude machen kann"
      summary="Der Wissens-MCP hilft überall dort, wo eine Antwort heute im Kopf einer Kollegin oder in alten Mails steckt. Claude findet Absprachen, Abläufe und Entscheidungen des Teams und nennt die Quelle dazu. Hier stehen sechs Use Cases für Büro und Kanzlei, jeweils mit einer Beispielfrage."
      casesHeadline="Sechs Situationen, in denen Wissen sonst fehlt"
      cases={[
        {
          title: "Kunden und Mandanten kennen",
          text: "Ansprechpartner, Absprachen und Besonderheiten stehen auf einer Seite je Kunde, auch wenn die zuständige Person nicht da ist.",
          prompt: "An wen geht das Angebot für die Müller GmbH, und worauf muss ich achten?",
        },
        {
          title: "Neue im Team einarbeiten",
          text: "Wer neu ist, fragt Claude nach Abläufen und bekommt die Antwort mit Quelle, ohne jemanden zu unterbrechen.",
          prompt: "Wie legen wir bei uns einen neuen Mandanten an? Nenne mir die Schritte.",
        },
        {
          title: "Vertretung übernehmen",
          text: "Der aktuelle Stand eines Projekts ist in einer Minute zusammengefasst, statt am Montag erst gesucht zu werden.",
          prompt: "Ich vertrete diese Woche Frau Kaya. Was ist der Stand bei Projekt Nord?",
        },
        {
          title: "Abläufe nachschlagen",
          text: "Wie etwas im Haus gemacht wird, steht an einer Stelle und gilt für alle gleich.",
          prompt: "Welche Freigabe brauche ich für eine Bestellung über 5.000 €?",
        },
        {
          title: "Entscheidungen verstehen",
          text: "Warum etwas so entschieden wurde, bleibt nachlesbar. Korrekturen lösen alte Einträge ab, löschen sie aber nicht.",
          prompt: "Warum haben wir den Lieferanten im Herbst gewechselt?",
        },
        {
          title: "Texte mit Hintergrund schreiben",
          text: "Angebote und Mails greifen auf das zu, was mit dem Kunden schon vereinbart ist.",
          prompt: "Entwirf ein Angebot für die Müller GmbH und halte dich an unsere Absprachen.",
        },
      ]}
      limits={[
        { title: "Originale archivieren", text: "Der Wissens-MCP speichert Text, nicht die Originaldatei. Das Dokumentenarchiv bleibt, wo es ist." },
        { title: "Aktuelle Zahlen abfragen", text: "Offene Posten oder Lagerbestände holt Claude besser direkt aus dem System, über eine eigene Anbindung." },
        { title: "Nur für sich selbst sammeln", text: "Für ein einzelnes Vorhaben reicht oft ein Projekt in Claude Desktop." },
      ]}
      faqs={[
        { question: "Womit fangen wir am besten an?", answer: "Mit den zehn Fragen, die in Ihrem Team am häufigsten gestellt werden. Dazu gibt es meist schon Dokumente, die Sie hochladen können." },
        { question: "Wer pflegt das Wissen?", answer: "Das Team selbst. Claude schlägt Seiten und Ergänzungen vor, ein Mensch nimmt sie an oder verwirft sie." },
        { question: "Sehen alle alles?", answer: "Nein. Eigenes Wissen ist privat, der Bereich Team ist für alle da, und weitere Bereiche teilen Sie mit einzelnen Personen." },
      ]}
      ctaHeadline="Welche Frage hören Sie jede Woche dreimal?"
      ctaText="Bringen Sie sie mit. In 30 Minuten überlegen wir, welches Wissen Claude dafür braucht."
    />
  );
}

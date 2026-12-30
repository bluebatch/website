import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "lokale-mcp-server/use-cases",
  "Lokale MCP-Server: Use Cases für Laufwerk und Software",
  "Sechs Use Cases für lokale MCP-Server: Akten prüfen, Projektordner zusammenfassen, Fachsoftware und interne Datenbanken abfragen. Mit Beispielaufträgen an Claude.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="lokale-mcp-server"
      name="Lokale MCP-Server"
      h1="Was Claude mit Ihren Laufwerken und Programmen machen kann"
      summary="Lokale MCP-Server lohnen sich, wenn die Unterlagen oder Programme nur im eigenen Haus erreichbar sind. Claude prüft damit Akten, fasst Projektordner zusammen oder beantwortet Fragen aus Fachsoftware und Datenbanken. Hier stehen sechs Use Cases mit Beispielaufträgen, dazu die Fälle, in denen ein anderer Weg besser passt."
      casesHeadline="Sechs Aufgaben mit Unterlagen aus dem eigenen Haus"
      cases={[
        {
          title: "Akten auf Vollständigkeit prüfen",
          text: "Claude geht den Ordner durch und sagt, was noch fehlt, bevor die Arbeit beginnt.",
          prompt: "Welche Unterlagen fehlen in der Akte Weber noch für die Erklärung 2025?",
        },
        {
          title: "Projektordner zusammenfassen",
          text: "Aus Protokollen, Mails und Plänen im Ordner wird ein kurzer Stand der Dinge.",
          prompt: "Fass den Ordner Projekt Nord zusammen: Stand, offene Fragen, nächste Termine.",
        },
        {
          title: "Frühere Vorgänge finden",
          text: "Ähnliche Fälle von früher sind schnell gefunden, auch wenn niemand mehr den Ordnernamen kennt.",
          prompt: "Hatten wir schon einmal einen Einspruch wegen eines häuslichen Arbeitszimmers?",
        },
        {
          title: "Fachsoftware befragen",
          text: "Programme ohne Zugang von außen lassen sich über einen passenden Server einbinden.",
          prompt: "Welche Aufträge aus dem letzten Monat sind noch nicht abgerechnet?",
        },
        {
          title: "Interne Datenbank auswerten",
          text: "Fragen in normaler Sprache statt einer Abfrage, die nur eine Person schreiben kann.",
          prompt: "Wie haben sich die Bestellungen im vierten Quartal gegenüber dem Vorjahr entwickelt?",
        },
        {
          title: "Verträge vergleichen",
          text: "Claude liest mehrere Fassungen und zeigt, was sich geändert hat.",
          prompt: "Vergleiche die beiden Mietverträge im Ordner Büro und liste die Unterschiede auf.",
        },
      ]}
      limits={[
        { title: "Cloud-Dienste anbinden", text: "Für Microsoft 365 und andere Dienste im Netz passt ein Remote-Server, der zentral läuft." },
        { title: "Ohne eigenen Rechner arbeiten", text: "Lokale Server laufen auf dem Rechner der Person. Agenten im Gateway nutzen andere Verbindungen." },
        { title: "Nur eine Weboberfläche", text: "Gibt es keine Schnittstelle, sondern nur eine Seite im Browser, hilft Browser Use." },
      ]}
      faqs={[
        { question: "Gibt es für unsere Software schon einen Server?", answer: "Das prüfen wir zuerst. Für viele Programme gibt es fertige MCP-Server, dann ist kein eigener nötig." },
        { question: "Kann Claude dabei etwas verändern?", answer: "Das hängt vom Server ab. Standard ist nur lesen. Je Server legen Sie fest, ob Claude vor jeder Nutzung fragt." },
        { question: "Sehen alle dieselben Akten?", answer: "Nein. Der Server arbeitet mit den Rechten der angemeldeten Person. Was sie nicht öffnen darf, erreicht auch Claude nicht." },
      ]}
      ctaHeadline="Welcher Ordner kostet Sie am meisten Zeit?"
      ctaText="Beschreiben Sie ihn uns. In 30 Minuten sagen wir Ihnen, wie Claude damit arbeiten kann."
    />
  );
}

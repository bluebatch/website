import { Database, FolderOpen, Wrench } from "lucide-react";
import { ClaudeDesktopMock, LocalServersScreen } from "@/components/mockups";
import FeaturePage, { featureMetadata } from "../feature-page";

export const metadata = featureMetadata(
  "lokale-mcp-server",
  "Lokale MCP-Server für Claude Desktop zentral verteilen",
  "Lokale MCP-Server im AI Gateway von Bluebatch: Claude Desktop erreicht Laufwerke, Fachsoftware und Datenbanken im Haus. Einmal hochladen, an alle verteilen.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="lokale-mcp-server"
      name="Lokale MCP-Server"
      h1="Lokale MCP-Server: Claude erreicht, was nur in Ihrem Haus steht"
      summary={
        <>
          Lokale MCP-Server verbinden Claude Desktop mit Laufwerken, Fachsoftware und Datenbanken hinter der Firewall. Sie
          laufen auf dem Rechner der Person, nicht in der Cloud. Im AI Gateway von Bluebatch laden Admins den Server
          einmal als .mcpb-Datei hoch, danach kommt er per Plugin auf alle ausgewählten Rechner.
        </>
      }
      mock={<LocalServersScreen />}
      outcomesHeadline="Claude arbeitet mit Ihren echten Unterlagen"
      outcomes={[
        { icon: FolderOpen, title: "Kein Hochladen von Hand", text: "Claude liest, was auf dem Laufwerk liegt. Niemand muss Dateien erst zusammensuchen." },
        { icon: Wrench, title: "Ihre Software bleibt", text: "Auch Programme ohne Anschluss nach außen lassen sich einbinden, ein Wechsel ist nicht nötig." },
        { icon: Database, title: "Alle auf demselben Stand", text: "Sie verteilen einmal zentral, auch neue Versionen. Von Rechner zu Rechner geht niemand." },
      ]}
      stepsHeadline="Vom Server zum Rechner"
      steps={[
        { title: "Hochladen", text: "Ein Admin lädt den Server einmal im Portal hoch. Das Gateway prüft die Datei." },
        { title: "Ins Plugin aufnehmen", text: "Der Server wird einem Plugin zugeordnet, zusammen mit den Skills, die ihn nutzen." },
        { title: "Verteilen", text: "Das Plugin geht an alle oder an ausgewählte Personen, auf Wunsch installiert es sich selbst." },
        { title: "Aktualisieren", text: "Neue Version hochladen und aktiv schalten. Nach etwa zehn Minuten ist sie auf den Rechnern." },
      ]}
      aside={
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>Kanzlei Müller · Private Gateway</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>Welche Unterlagen fehlen in der Akte Weber noch für die Erklärung 2025?</ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>Akten-Laufwerk · Ordner Weber geöffnet, 9 Dateien gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Es fehlen zwei Spendenbescheinigungen und die Jahresabrechnung der Hausverwaltung.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      controlHeadline="Code auf Ihren Rechnern, unter Ihrer Kontrolle"
      control={[
        { title: "Nur Admins laden hoch", text: "Ein lokaler Server ist ein Programm mit den Rechten der angemeldeten Person. Deshalb kommt er nur über Admins ins Portal." },
        { title: "Rückfrage als Vorgabe", text: "Je Server entscheiden Sie, ob Claude vor jeder Nutzung fragt oder die Werkzeuge immer nutzen darf." },
        {
          title: "Läuft nie im Gateway",
          text: "Das Gateway verteilt den Server nur. Was Claude damit liest, geht als Teil des Gesprächs an das Modell, wie jede andere Eingabe.",
        },
      ]}
      useCasesTeaser="Akten auf dem Laufwerk, Fachsoftware, interne Datenbanken: sechs Aufgaben mit Beispielauftrag."
      offerTeaser="Was ein lokaler MCP-Server kostet, fertig oder eigens gebaut, und wie Sie starten."
      articles={[
        { href: "/blog/was-ist-mcp-server", title: "Was ist ein MCP-Server?", text: "Der Standard hinter KI-Agenten erklärt." },
        { href: "/blog/claude-plugins", title: "Claude Plugins", text: "Was sie sind und wie Sie sie im Team verteilen." },
      ]}
      faqs={[
        {
          question: "Was ist der Unterschied zwischen lokalem und Remote-MCP-Server?",
          answer:
            "Ein lokaler MCP-Server läuft als Programm auf dem Rechner und erreicht, was dieser Rechner erreicht. Ein Remote-Server läuft auf einem Server im Netz und wird über eine Adresse angesprochen. Für Cloud-Dienste wie Microsoft 365 passt der Remote-Weg, für Laufwerke der lokale.",
        },
        {
          question: "Brauchen wir dafür eine Softwareverteilung?",
          answer:
            "Nein. Claude Desktop holt das Plugin mit dem Server über das Gateway ab. Manche Server brauchen eine Laufzeit wie Node oder Python auf dem Rechner. Server vom Typ „binary“ kommen ohne aus.",
        },
        {
          question: "In welchen Bereichen von Claude Desktop funktionieren sie?",
          answer: "Lokale Server aus Plugins laufen in Cowork und im Code-Tab. Im normalen Chat gibt es keine Plugins.",
        },
        {
          question: "Baut Bluebatch auch eigene Server?",
          answer:
            "Ja. Wir entwickeln Plugins und MCP-Server für Ihre Systeme, ab 2.500 €. Vorher prüfen wir, ob es für Ihre Software schon einen passenden Server gibt.",
        },
      ]}
      ctaHeadline="Welches System soll Claude bei Ihnen erreichen?"
      ctaText="Nennen Sie uns die Software oder das Laufwerk. Wir sagen Ihnen, ob ein lokaler Server der richtige Weg ist."
    />
  );
}

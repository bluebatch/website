import { Building2, History, Users } from "lucide-react";
import { InternalLink } from "@/components/buttons";
import { ClaudeDesktopMock } from "@/components/mockups";
import FeaturePage, { featureMetadata } from "../feature-page";
import { KnowledgeScreen } from "../feature-mocks";

export const metadata = featureMetadata(
  "wissen",
  "Wissens-MCP: das gemeinsame Gedächtnis für Claude",
  "Der Wissens-MCP im AI Gateway von Bluebatch: Claude findet Kunden, Projekte und Abläufe Ihres Teams wieder, mit Quelle, Datum und Rechten je Bereich.",
);

export default function Page() {
  return (
    <FeaturePage
      slug="wissen"
      name="Wissens-MCP"
      h1="Wissens-MCP: Claude kennt Ihre Kunden, Projekte und Abläufe"
      summary={
        <>
          Der Wissens-MCP im AI Gateway von Bluebatch gibt Claude ein gemeinsames Gedächtnis für Teams. Kunden, Projekte,
          Abläufe und Entscheidungen stehen auf eigenen Seiten, jeder Eintrag mit Quelle. Claude durchsucht sie in Claude
          Desktop und Claude Code, und jede Person findet nur, was sie lesen darf.
        </>
      }
      mock={<KnowledgeScreen />}
      outcomesHeadline="Wissen, das nicht an einer Person hängt"
      outcomes={[
        { icon: Building2, title: "Weniger Rückfragen", text: "Wer etwas zu einem Kunden oder Ablauf wissen will, fragt Claude statt die Kollegin." },
        { icon: History, title: "Schneller eingearbeitet", text: "Neue im Team finden Absprachen und Abläufe, ohne sich durch alte Mails zu suchen." },
        { icon: Users, title: "Antworten zum Nachprüfen", text: "Claude nennt die Quelle zur Antwort. Vorschläge werden erst nach der Freigabe sichtbar." },
      ]}
      stepsHeadline="So kommt Wissen hinein und wieder heraus"
      steps={[
        { title: "Dokumente hochladen", text: "Markdown, Text, PDF und Word. Claude liest sie und schlägt Seiten vor." },
        { title: "Vorschläge prüfen", text: "Ein Mensch nimmt jeden Vorschlag an, ändert ihn oder verwirft ihn." },
        { title: "Im Gespräch ergänzen", text: "Claude schlägt Neues aus dem Chat vor, wenn Sie das einschalten. Sichtbar wird es nach der Freigabe." },
        { title: "Einfach fragen", text: "Claude sucht nach Wörtern und nach Bedeutung und nennt Seite und Quelle zur Antwort." },
      ]}
      aside={
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>Kanzlei Müller · Private Gateway</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>An wen geht das Angebot für die Müller GmbH, und worauf muss ich achten?</ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>Wissen durchsuchen · 2 Treffer in Team</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>An Frau Kaya im Einkauf, als PDF. Das Zahlungsziel ist 30 Tage, geliefert wird ans Lager in Fürth.</p>
            <p>Quellen: Telefonat vom 12.11., Mail von Herrn Müller vom 26.10.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      }
      controlHeadline="Wer was sieht, ist geregelt"
      control={[
        {
          title: "Lesen, vorschlagen, schreiben",
          text: "Als Admin legen Sie fest, was Claude im Chat darf. In der Vorgabe liest es nur, geändert wird im Portal.",
        },
        {
          title: "Private Inhalte bleiben privat",
          text: "Mein Wissen gehört der Person. Auch Admins sehen fremde private Inhalte nicht.",
        },
        {
          title: "Gespeichert in Frankfurt",
          text: (
            <>
              Anders als Chats liegt das Wissen im Gateway, bei AWS in Frankfurt. Auch die Suche läuft dort. Mehr unter{" "}
              <InternalLink href="/managed-claude/datenschutz" variant="underline">
                Datenschutz
              </InternalLink>
              .
            </>
          ),
        },
      ]}
      useCasesTeaser="Kundenwissen, Einarbeitung, Vertretung: sechs Situationen, in denen gemeinsames Wissen hilft."
      offerTeaser="Was der Wissens-MCP kostet, was wir vorher klären und wie Sie starten."
      articles={[
        { href: "/blog/aws-bedrock-knowledge-base", title: "AWS Bedrock Knowledge Base", text: "Wie KI in eigenen Dokumenten sucht." },
        { href: "/blog/claude-projects", title: "Claude Projects", text: "Projektkoordinator und Threads erklärt." },
      ]}
      faqs={[
        {
          question: "Was ist ein Wissens-MCP?",
          answer:
            "Ein Wissens-MCP ist ein MCP-Server, über den Claude auf eine gepflegte Wissensbasis zugreift. Der von Bluebatch speichert Seiten zu Kunden, Projekten und Abläufen und gibt Claude Werkzeuge zum Suchen und Lesen, je nach Einstellung auch zum Vorschlagen und Schreiben.",
        },
        {
          question: "Was ist der Unterschied zu Claude Projekten?",
          answer:
            "In Claude Desktop über das Gateway liegt ein Projekt auf dem Rechner der Person. Das Wissen liegt zentral, gilt für das ganze Team und hat Rechte je Bereich. Claude findet es in jeder Unterhaltung, nicht nur in einem Projekt.",
        },
        {
          question: "Bleiben die hochgeladenen Originale erhalten?",
          answer:
            "Gespeichert wird der Text, nicht die Originaldatei. Sie können zu jedem Dokument den Ablageort und eine zuständige Person angeben, damit das Original auffindbar bleibt.",
        },
        {
          question: "Können wir Wissen wieder löschen?",
          answer:
            "Ja. Gelöschte Seiten liegen 30 Tage im Papierkorb. Wenn es der Datenschutz verlangt, löschen Sie sofort und endgültig.",
        },
      ]}
      ctaHeadline="Welches Wissen sollte Claude bei Ihnen kennen?"
      ctaText="Wir zeigen Ihnen den Wissens-MCP live und überlegen mit Ihnen, welche Seitenarten zu Ihrem Haus passen."
    />
  );
}

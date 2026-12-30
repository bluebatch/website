import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { FaqContainer, GeoSummary, IntroBox, ProseColumns, Typo } from "@/components/ui";
import { OfferCard } from "@/components/cards";
import { ContactButton, InternalLink } from "@/components/buttons";
import { HubDiagram } from "@/components/diagrams";
import { UsageScreen } from "@/components/mockups";
import { Bot, Globe, MonitorCog, Server, ShieldCheck } from "lucide-react";
import { featureMetadata } from "./feature-page";
import FeatureGrid from "./feature-grid";

export const metadata = featureMetadata(
  "",
  "AI Gateway für Claude: alle Funktionen im Überblick",
  "Das AI Gateway von Bluebatch für Claude: Agenten, Wissens-MCP, lokale MCP-Server, Desktop Use, Browser Use und Open Design, zentral gesteuert aus Frankfurt.",
);

const faqs = [
  {
    question: "Was ist ein AI Gateway?",
    answer:
      "Ein AI Gateway ist die zentrale Stelle, über die alle Anfragen eines Unternehmens an KI-Modelle laufen. Es prüft Anmeldung und Rechte, setzt Limits durch und rechnet den Verbrauch ab. Das Private Claude AI Gateway von Bluebatch macht das für Claude über AWS Bedrock in der EU.",
  },
  {
    question: "Müssen wir alle Funktionen nutzen?",
    answer:
      "Nein. Die meisten Teams starten mit Claude Desktop im Chat und in Cowork. Weitere Funktionen kommen dazu, wenn ein konkreter Ablauf sie braucht, und lassen sich über Plugins und Connectors gezielt einzelnen Personen geben.",
  },
  {
    question: "Was ist der Unterschied zwischen Browser Use und Desktop Use?",
    answer:
      "Browser Use arbeitet in Google Chrome, also in Webanwendungen. Desktop Use ist für Dateien und Dokumente auf dem Rechner gedacht. Für ein System mit Schnittstelle ist ein MCP-Server meist der stabilere Weg als beide.",
  },
  {
    question: "Was kostet das AI Gateway?",
    answer:
      "Die Einrichtung kostet einmalig 1.500 € zzgl. USt. Danach zahlen Sie die Modellkosten nach Verbrauch laut Preisliste, ohne Lizenz pro Kopf. Was eine einzelne Funktion bei Ihnen an Einrichtung braucht, klären wir im Gespräch.",
  },
];

export default function Page() {
  return (
    <>
      <ContentWrapper isFirstSection>
        <IntroBox textCentered size="small">
          <IntroBox.PreHeadline>Private Claude AI Gateway</IntroBox.PreHeadline>
        </IntroBox>
        <Typo.H1 className="mx-auto max-w-4xl text-center text-balance">
          Das AI Gateway für Claude: mehr als ein Chat
        </Typo.H1>
        <GeoSummary align="center">
          Das AI Gateway von Bluebatch verbindet Unternehmen und Kanzleien mit Claude von Anthropic, über AWS Bedrock in
          der EU. Neben dem Chat bringt es sechs Funktionen mit: Agenten, Wissens-MCP, lokale MCP-Server, Desktop Use,
          Browser Use und Open Design. Anmeldung, Limits und Abrechnung laufen dabei an einer Stelle.
        </GeoSummary>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <ContactButton icon="chat">Live-Demo vereinbaren</ContactButton>
          <InternalLink href="#funktionen" resolve={false}>
            Alle Funktionen ansehen
          </InternalLink>
        </div>
        <HubDiagram
          className="mx-auto mt-14 max-w-4xl"
          center={{
            icon: <ShieldCheck className="h-5 w-5" />,
            label: "AI Gateway",
            sublabel: "Anmeldung, Rechte, Limits, Abrechnung",
          }}
          spokes={[
            { icon: <Bot className="h-5 w-5" />, label: "Agenten", sublabel: "Arbeiten nach Zeitplan" },
            { icon: <Server className="h-5 w-5" />, label: "MCP-Server", sublabel: "Wissen, Laufwerke, Fachsoftware" },
            { icon: <Globe className="h-5 w-5" />, label: "Browser", sublabel: "Webanwendungen in Chrome" },
            { icon: <MonitorCog className="h-5 w-5" />, label: "Desktop", sublabel: "Dateien und Dokumente" },
          ]}
        />
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light" id="funktionen">
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Sechs Funktionen, jede mit eigener Seite</IntroBox.Headline>
          <IntroBox.Paragraph>
            Was Sie damit erreichen, wofür es sich eignet und wer dabei was darf.
          </IntroBox.Paragraph>
        </IntroBox>
        <FeatureGrid />
      </ContentWrapper>

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Welche Funktion passt zu welcher Aufgabe?</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto max-w-6xl">
          <ProseColumns.Item title="Es soll von selbst laufen">
            Wiederkehrende Aufgaben ohne Anstoß, etwa jeden Morgen der Posteingang: Das machen Agenten.
          </ProseColumns.Item>
          <ProseColumns.Item title="Claude soll sich etwas merken">
            Kunden, Absprachen und Abläufe, die das ganze Team braucht, gehören in den Wissens-MCP.
          </ProseColumns.Item>
          <ProseColumns.Item title="Das System steht im Haus">
            Laufwerk, Fachsoftware oder Datenbank hinter der Firewall erreichen lokale MCP-Server.
          </ProseColumns.Item>
          <ProseColumns.Item title="Es gibt nur eine Weboberfläche">
            Hat eine Anwendung keine Schnittstelle, bedient Claude sie mit Browser Use in Chrome.
          </ProseColumns.Item>
          <ProseColumns.Item title="Die Arbeit liegt auf dem Rechner">
            Ordner aufräumen, Dokumente auswerten, Listen anlegen: Dafür gibt es Desktop Use.
          </ProseColumns.Item>
          <ProseColumns.Item title="Es soll gut aussehen">
            Entwürfe und Präsentationen im eigenen Design entstehen mit Open Design.
          </ProseColumns.Item>
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <SimpleGrid cols={2} className="items-center gap-12">
          <div>
            <IntroBox textCentered={false} size="wide">
              <IntroBox.PreHeadline>Eine Stelle für alles</IntroBox.PreHeadline>
              <IntroBox.Headline className="lg:text-4xl!">Verbrauch und Limits bleiben im Blick</IntroBox.Headline>
              <IntroBox.Subline>
                Jede Anfrage an Claude läuft über das Gateway und zählt auf das Budget der Person oder des Agenten. Ist ein
                Limit erreicht, lehnt das Gateway weitere Anfragen ab.
              </IntroBox.Subline>
            </IntroBox>
            <InternalLink href="/managed-claude/zentrale-steuerung">Zum Managed Claude Interface</InternalLink>
          </div>
          <div className="min-w-0">
            <UsageScreen sidebar={false} compact />
          </div>
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Die Grundlage darunter</IntroBox.Headline>
        </IntroBox>
        <SimpleGrid cols={3} className="gap-6">
          <OfferCard
            href="/managed-claude/claude-app"
            title="Claude App"
            description="Chat, Cowork und Projekte in Claude Desktop, für das ganze Team."
            linkLabel="Zur Claude App"
          />
          <OfferCard
            href="/managed-claude/plugins"
            title="Plugins"
            description="Skills und MCP-Server bündeln und an ausgewählte Personen verteilen."
            linkLabel="Zu den Plugins"
          />
          <OfferCard
            href="/managed-claude/datenschutz"
            title="Datenschutz"
            description="Wo Ihre Daten laufen, welche Verträge gelten und was gespeichert wird."
            linkLabel="Zum Datenschutz"
          />
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer faqs={faqs} headline="Fragen zum AI Gateway" intro="Die Grundlagen in Kürze." />
      </ContentWrapper>

      <ContentWrapper colorScheme="primary-darker">
        <IntroBox dark textCentered>
          <IntroBox.Headline className="text-balance">Welche Funktion bringt Ihnen am meisten?</IntroBox.Headline>
          <IntroBox.Paragraph>
            In 30 Minuten zeigen wir Ihnen das Gateway an Ihren Aufgaben und sagen ehrlich, womit Sie anfangen sollten.
          </IntroBox.Paragraph>
        </IntroBox>
        <div className="flex justify-center">
          <ContactButton size="lg">Live-Demo vereinbaren</ContactButton>
        </div>
      </ContentWrapper>
    </>
  );
}

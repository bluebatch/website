import type { Metadata } from "next";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { FaqContainer, IntroBox, ProseColumns } from "@/components/ui";
import { PriceCard } from "@/components/cards";
import {
  Hero2Column,
  Hero2ColumnTextColumn,
  Hero2ColumnMediaColumn,
  Hero2ColumnPreHeadline,
  Hero2ColumnHeadline,
  Hero2ColumnDescription,
  Hero2ColumnCallToAction,
  Hero2ColumnSubtext,
} from "@/components/heroes";
import { StepJourneyRow } from "@/components/sections";
import { ContactButton, InternalLink } from "@/components/buttons";
import { AuditReportMock } from "@/components/mockups";
import {
  CLAUDE_AUDIT_AREAS,
  CLAUDE_AUDIT_FAQ,
  CLAUDE_AUDIT_PRICE,
  CLAUDE_AUDIT_PRICE_NOTE,
  CLAUDE_AUDIT_RESULTS,
  CLAUDE_AUDIT_STEPS,
} from "@/lib/claude-audit";

// Money Page zum Claude Audit. Preis, Umfang und Antworten: lib/claude-audit.ts.
// Ads-Varianten: /claude-code-audit und /claude-audit-kanzlei (noindex).

const description =
  "Claude Audit zum Festpreis: Bluebatch prüft Skills, MCP-Server, Rechte und Konten und liefert einen Bericht mit Maßnahmenliste. 1.000 € zzgl. USt.";

export const metadata: Metadata = {
  title: "Claude Audit für 1.000 Euro Festpreis | Bluebatch",
  description,
  openGraph: {
    title: "Claude Audit für 1.000 Euro Festpreis",
    description,
    type: "website",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/og?title=Claude%20Audit%20f%C3%BCr%201.000%20Euro%20Festpreis&eyebrow=Managed%20Claude",
        width: 1200,
        height: 630,
        alt: "Claude Audit für 1.000 Euro Festpreis",
      },
    ],
  },
  alternates: {
    canonical: "/managed-claude/claude-audit",
  },
};

export default function Page() {
  return (
    <>
      <ContentWrapper isFirstSection>
        <Hero2Column>
          <Hero2ColumnTextColumn>
            <Hero2ColumnPreHeadline>Claude Audit</Hero2ColumnPreHeadline>
            <Hero2ColumnHeadline>
              Claude Audit für 1.000 Euro Festpreis
            </Hero2ColumnHeadline>
            <Hero2ColumnDescription geo>
              Das Claude Audit von Bluebatch prüft für 1.000 € zzgl. USt., wie
              sicher Claude in einem Unternehmen eingerichtet ist. Geprüft werden
              Skills und Plugins, MCP-Server und Connectors, Rechte und
              Einstellungen sowie Konten und Datenwege. Das Ergebnis ist ein
              schriftlicher Bericht mit Befunden nach Dringlichkeit, einer
              Maßnahmenliste und einem Abschlussgespräch.
            </Hero2ColumnDescription>
            <Hero2ColumnCallToAction>
              <ContactButton icon="chat">Audit anfragen</ContactButton>
            </Hero2ColumnCallToAction>
            <Hero2ColumnSubtext>
              Warum gerade jetzt?{" "}
              <InternalLink href="/blog/skills-sh-malware" variant="underline">
                Schädliche Skills auf skills.sh
              </InternalLink>
            </Hero2ColumnSubtext>
          </Hero2ColumnTextColumn>
          <Hero2ColumnMediaColumn>
            <PriceCard>
              <PriceCard.Head>
                <PriceCard.Label>Claude Audit</PriceCard.Label>
                <PriceCard.Price>
                  <PriceCard.Amount>{CLAUDE_AUDIT_PRICE}</PriceCard.Amount>
                  <PriceCard.Unit>{CLAUDE_AUDIT_PRICE_NOTE}</PriceCard.Unit>
                </PriceCard.Price>
              </PriceCard.Head>
              <PriceCard.Items>
                {CLAUDE_AUDIT_RESULTS.map((item) => (
                  <PriceCard.Item key={item}>{item}</PriceCard.Item>
                ))}
              </PriceCard.Items>
              <PriceCard.Note>
                Bezahlung per Rechnung nach der Bestellung.
              </PriceCard.Note>
            </PriceCard>
          </Hero2ColumnMediaColumn>
        </Hero2Column>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Was wir prüfen</IntroBox.PreHeadline>
          <IntroBox.Headline>Vier Bereiche, ein Bericht</IntroBox.Headline>
          <IntroBox.Paragraph>
            Claude liest Dateien, nutzt Werkzeuge und führt auf Wunsch Befehle
            aus. Wie sicher das ist, entscheidet die Einrichtung.
          </IntroBox.Paragraph>
        </IntroBox>
        <ProseColumns cols={2} wide className="mx-auto mt-10 max-w-5xl">
          {CLAUDE_AUDIT_AREAS.map((area) => (
            <ProseColumns.Item key={area.title} title={area.title}>
              {area.text}
            </ProseColumns.Item>
          ))}
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper>
        <SimpleGrid cols={2} className="items-center gap-10! lg:gap-16!">
          <IntroBox textCentered={false} size="wide">
            <IntroBox.PreHeadline>Ergebnis</IntroBox.PreHeadline>
            <IntroBox.Headline>
              Ein Bericht, mit dem Sie arbeiten können
            </IntroBox.Headline>
            <IntroBox.Paragraph>
              Jeder Befund bekommt eine Einstufung: sofort, bald oder in Ordnung.
              Dazu steht, was zu tun ist. So kann Ihre IT direkt loslegen, und
              die Geschäftsführung sieht, wo das Unternehmen steht.
            </IntroBox.Paragraph>
            <IntroBox.Paragraph>
              Sie setzen die Maßnahmen selbst um oder beauftragen uns. Das Audit
              verpflichtet Sie zu nichts weiter.
            </IntroBox.Paragraph>
          </IntroBox>
          <AuditReportMock />
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper colorScheme="gradient-cool">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Ablauf</IntroBox.PreHeadline>
          <IntroBox.Headline>Vom Vorgespräch zum Bericht</IntroBox.Headline>
        </IntroBox>
        <StepJourneyRow className="mt-10">
          {CLAUDE_AUDIT_STEPS.map((step, i) => (
            <StepJourneyRow.Step key={step.title} n={i + 1}>
              <StepJourneyRow.Title>{step.title}</StepJourneyRow.Title>
              <StepJourneyRow.Description>{step.text}</StepJourneyRow.Description>
            </StepJourneyRow.Step>
          ))}
        </StepJourneyRow>
      </ContentWrapper>

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Für wen</IntroBox.PreHeadline>
          <IntroBox.Headline>Wann sich das Audit lohnt</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto mt-10 max-w-6xl">
          <ProseColumns.Item title="Entwicklungsteams">
            Ihre Entwickler nutzen Claude Code und installieren Skills oder
            MCP-Server selbst. Eine gemeinsame Liste gibt es nicht.
          </ProseColumns.Item>
          <ProseColumns.Item title="Kanzleien">
            Claude ist im Haus, vielleicht über private Konten. Sie wollen
            wissen, ob Mandantendaten betroffen sein können.
          </ProseColumns.Item>
          <ProseColumns.Item title="Mittelstand">
            Claude wächst von einzelnen Nutzern zum Werkzeug für alle. Vor dem
            nächsten Schritt soll die Einrichtung stimmen.
          </ProseColumns.Item>
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer
          headline="Fragen zum Claude Audit"
          intro="Was vor der Bestellung gefragt wird."
          faqs={[
            CLAUDE_AUDIT_FAQ.kosten,
            CLAUDE_AUDIT_FAQ.umfang,
            CLAUDE_AUDIT_FAQ.zugriff,
            {
              question: "Müssen wir Claude über Bluebatch nutzen?",
              answer:
                "Nein. Das Audit prüft Ihre bestehende Einrichtung, egal ob Sie Claude direkt bei Anthropic, über einen Cloud-Anbieter oder über uns nutzen.",
            },
            CLAUDE_AUDIT_FAQ.grenzen,
            CLAUDE_AUDIT_FAQ.notfall,
          ]}
        />
      </ContentWrapper>

      <ContentWrapper colorScheme="primary-darker">
        <IntroBox dark textCentered>
          <IntroBox.Headline>Claude prüfen lassen?</IntroBox.Headline>
          <IntroBox.Paragraph>
            Im Vorgespräch klären wir, wie Sie Claude nutzen, und legen den
            Umfang fest. Danach entscheiden Sie.
          </IntroBox.Paragraph>
        </IntroBox>
        <div className="flex justify-center">
          <ContactButton size="lg">Audit anfragen</ContactButton>
        </div>
      </ContentWrapper>
    </>
  );
}

import { ContentWrapper } from "@/components/layout";
import { IntroBox, ProseColumns } from "@/components/ui";
import { StepJourneyRow } from "@/components/sections";
import { CLAUDE_AUDIT_AREAS, CLAUDE_AUDIT_STEPS } from "@/lib/claude-audit";

// Bausteine der Ads-Seiten zum Claude Audit (Funnel, noindex). Inhalte kommen
// aus lib/claude-audit.ts, damit Preis und Umfang überall gleich sind.
// Keine Links nach außen (Sackgassen-Prinzip).

export function AuditAreas({ headline }: { headline: string }) {
  return (
    <ContentWrapper colorScheme="white">
      <IntroBox textCentered size="small">
        <IntroBox.PreHeadline>Was wir prüfen</IntroBox.PreHeadline>
        <IntroBox.Headline className="mb-0! text-balance">
          {headline}
        </IntroBox.Headline>
      </IntroBox>
      <ProseColumns cols={2} wide className="mx-auto mt-10 max-w-5xl">
        {CLAUDE_AUDIT_AREAS.map((area) => (
          <ProseColumns.Item key={area.title} title={area.title}>
            {area.text}
          </ProseColumns.Item>
        ))}
      </ProseColumns>
    </ContentWrapper>
  );
}

export function AuditSteps() {
  return (
    <ContentWrapper colorScheme="gray-light">
      <IntroBox textCentered size="small">
        <IntroBox.PreHeadline>Ablauf</IntroBox.PreHeadline>
        <IntroBox.Headline className="mb-0! text-balance">
          Vom Vorgespräch zum Bericht
        </IntroBox.Headline>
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
  );
}

import type { ReactNode } from "react";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { FaqContainer, GeoSummary, IntroBox, ProseColumns, Typo } from "@/components/ui";
import { OfferCard, SimpleCard } from "@/components/cards";
import { ContactButton, InternalLink } from "@/components/buttons";
import FeatureTabs from "./feature-tabs";
import { FeatureCta } from "./feature-page";
import { featureHref } from "./features";

// Seite 2 von 3 je Integration: was man damit machen kann.

interface UseCasesPageProps {
  slug: string;
  name: string;
  h1: string;
  summary: ReactNode;
  casesHeadline: string;
  /** `prompt`: Beispielauftrag in normaler Sprache */
  cases: { title: string; text: string; prompt: string }[];
  /** Wofür die Integration nicht gedacht ist, mit dem besseren Weg */
  limits: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaText: string;
}

export default function UseCasesPage(props: UseCasesPageProps) {
  return (
    <>
      <ContentWrapper isFirstSection>
        <IntroBox textCentered size="small">
          <IntroBox.PreHeadline>{props.name} · Use Cases</IntroBox.PreHeadline>
        </IntroBox>
        <Typo.H1 className="mx-auto max-w-4xl text-center text-balance">{props.h1}</Typo.H1>
        <GeoSummary align="center">{props.summary}</GeoSummary>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <ContactButton icon="chat">Eigenen Fall besprechen</ContactButton>
          <InternalLink href={featureHref(props.slug)}>{`${props.name}: so funktioniert es`}</InternalLink>
        </div>
        <FeatureTabs slug={props.slug} active="use-cases" />
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">{props.casesHeadline}</IntroBox.Headline>
          <IntroBox.Paragraph>Zu jedem Fall steht ein Beispiel, wie der Auftrag an Claude klingen kann.</IntroBox.Paragraph>
        </IntroBox>
        <SimpleGrid cols={2} className="gap-6">
          {props.cases.map(({ title, text, prompt }) => (
            <SimpleCard key={title} align="left" className="rounded-2xl">
              <Typo.H3 className="mt-0!">{title}</Typo.H3>
              <Typo.Paragraph textColor="muted">{text}</Typo.Paragraph>
              <p className="rounded-xl bg-primary-50 px-4 py-3 text-sm text-primary-900">„{prompt}“</p>
            </SimpleCard>
          ))}
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Wann ein anderer Weg besser passt</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto max-w-6xl">
          {props.limits.map(({ title, text }) => (
            <ProseColumns.Item key={title} title={title}>
              {text}
            </ProseColumns.Item>
          ))}
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <SimpleGrid cols={2} className="mx-auto max-w-4xl gap-6">
          <OfferCard
            href={featureHref(props.slug)}
            title="So funktioniert es"
            description="Was die Integration macht, wie sie abläuft und wer dabei was darf."
            linkLabel={`Beschreibung: ${props.name}`}
          />
          <OfferCard
            href={featureHref(props.slug, "angebot")}
            title="Angebot und Preise"
            description="Was es kostet, was im Angebot steht und wie Sie starten."
            linkLabel={`${props.name}: zum Angebot`}
            highlight
          />
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper bodyWidth="small">
        <FaqContainer faqs={props.faqs} headline={`${props.name} im Alltag: häufige Fragen`} />
      </ContentWrapper>

      <FeatureCta headline={props.ctaHeadline} text={props.ctaText} />
    </>
  );
}

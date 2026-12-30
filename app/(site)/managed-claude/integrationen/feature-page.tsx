import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import {
  FaqContainer,
  GeoSummary,
  IntroBox,
  ProseColumns,
  TimelineAsSteps,
  TimelineAsStepsStep,
  Typo,
} from "@/components/ui";
import { ContactButton, InternalLink } from "@/components/buttons";
import { OfferCard } from "@/components/cards";
import IconTitle from "../icon-title";
import FeatureGrid from "./feature-grid";
import FeatureTabs from "./feature-tabs";
import { featureHref } from "./features";

// Seite 1 von 3 je Integration: Beschreibung (was es macht, wie es geht).
// Seite 2: use-cases-page.tsx, Seite 3: offer-page.tsx.

interface FeaturePageProps {
  slug: string;
  name: string;
  h1: string;
  summary: ReactNode;
  mock: ReactNode;
  /** Was sich für das Team ändert */
  outcomes: { icon: LucideIcon; title: string; text: string }[];
  outcomesHeadline: string;
  steps: { title: string; text: ReactNode }[];
  stepsHeadline: string;
  /** Mock neben den Schritten */
  aside: ReactNode;
  control: { title: string; text: ReactNode }[];
  controlHeadline: string;
  /** Ein Satz je Karte: was auf den beiden Schwesterseiten steht */
  useCasesTeaser: string;
  offerTeaser: string;
  /** Vertiefende Beiträge zum Thema. Nur Seiten, die es schon gibt. */
  articles?: { href: string; title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaText: string;
}

/** `path` relativ zu /managed-claude/integrationen, z.B. "agenten/use-cases" */
export function featureMetadata(path: string, title: string, description: string): Metadata {
  return {
    title: `${title} | Bluebatch`,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "de_DE",
      siteName: "Bluebatch",
      images: [
        {
          url: `/og?title=${encodeURIComponent(title)}&eyebrow=${encodeURIComponent("Claude Integrationen")}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    alternates: { canonical: `/managed-claude/integrationen/${path}` },
  };
}

export default function FeaturePage(props: FeaturePageProps) {
  return (
    <>
      <ContentWrapper isFirstSection>
        <IntroBox textCentered size="small">
          <IntroBox.PreHeadline>Integration · {props.name}</IntroBox.PreHeadline>
        </IntroBox>
        <Typo.H1 className="mx-auto max-w-4xl text-center text-balance">{props.h1}</Typo.H1>
        <GeoSummary align="center">{props.summary}</GeoSummary>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <ContactButton icon="chat">Live-Demo vereinbaren</ContactButton>
          <InternalLink href="/managed-claude/integrationen">Alle Integrationen</InternalLink>
        </div>
        <FeatureTabs slug={props.slug} active="beschreibung" />
        <div className="relative isolate mx-auto mt-12 max-w-5xl">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[5%] -top-10 bottom-[10%] -z-10 rounded-[4rem] bg-gradient-to-b from-primary-200/70 via-primary-100/40 to-transparent blur-3xl"
          />
          {props.mock}
        </div>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Das erreichen Sie damit</IntroBox.PreHeadline>
          <IntroBox.Headline className="text-balance">{props.outcomesHeadline}</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto max-w-6xl">
          {props.outcomes.map(({ icon, title, text }) => (
            <ProseColumns.Item key={title} title={<IconTitle icon={icon}>{title}</IconTitle>}>
              {text}
            </ProseColumns.Item>
          ))}
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper>
        <SimpleGrid cols={2} className="items-center gap-12">
          {/* clip: die Schritte gleiten von rechts herein */}
          <div className="-mx-2 overflow-x-clip px-2">
            <IntroBox textCentered={false} size="wide">
              <IntroBox.PreHeadline>So funktioniert es</IntroBox.PreHeadline>
              <IntroBox.Headline className="lg:text-4xl!">{props.stepsHeadline}</IntroBox.Headline>
            </IntroBox>
            <TimelineAsSteps>
              {props.steps.map(({ title, text }, index) => (
                <TimelineAsStepsStep key={title} value={index + 1} isLast={index === props.steps.length - 1}>
                  <Typo.H3 className="mt-1!">{title}</Typo.H3>
                  <Typo.Paragraph textColor="muted">{text}</Typo.Paragraph>
                </TimelineAsStepsStep>
              ))}
            </TimelineAsSteps>
          </div>
          <div className="min-w-0">{props.aside}</div>
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Rechte und Daten</IntroBox.PreHeadline>
          <IntroBox.Headline className="text-balance">{props.controlHeadline}</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto max-w-6xl">
          {props.control.map(({ title, text }) => (
            <ProseColumns.Item key={title} title={title}>
              {text}
            </ProseColumns.Item>
          ))}
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Wie es weitergeht</IntroBox.Headline>
        </IntroBox>
        <SimpleGrid cols={2} className="mx-auto max-w-4xl gap-6">
          <OfferCard
            href={featureHref(props.slug, "use-cases")}
            title="Use Cases"
            description={props.useCasesTeaser}
            linkLabel={`${props.name}: Use Cases ansehen`}
          />
          <OfferCard
            href={featureHref(props.slug, "angebot")}
            title="Angebot und Preise"
            description={props.offerTeaser}
            linkLabel={`${props.name}: zum Angebot`}
            highlight
          />
        </SimpleGrid>
      </ContentWrapper>

      {props.articles && props.articles.length > 0 && (
        <ContentWrapper colorScheme="gray-light">
          <IntroBox textCentered>
            <IntroBox.Headline className="text-balance">Beiträge zum Thema {props.name}</IntroBox.Headline>
          </IntroBox>
          <SimpleGrid cols={3} className="gap-6">
            {props.articles.map(({ href, title, text }) => (
              <OfferCard key={href} href={href} title={title} description={text} linkLabel="Beitrag lesen" />
            ))}
          </SimpleGrid>
        </ContentWrapper>
      )}

      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">Weitere Integrationen</IntroBox.Headline>
        </IntroBox>
        <FeatureGrid exclude={props.slug} />
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer
          faqs={props.faqs}
          headline={`Fragen zu ${props.name}`}
          intro="Was vor der Entscheidung am häufigsten gefragt wird."
        />
      </ContentWrapper>

      <FeatureCta headline={props.ctaHeadline} text={props.ctaText} />
    </>
  );
}

export function FeatureCta({ headline, text }: { headline: string; text: string }) {
  return (
    <ContentWrapper colorScheme="primary-darker">
      <IntroBox dark textCentered>
        <IntroBox.Headline className="text-balance">{headline}</IntroBox.Headline>
        <IntroBox.Paragraph>{text}</IntroBox.Paragraph>
      </IntroBox>
      <div className="flex justify-center">
        <ContactButton size="lg">Gespräch vereinbaren</ContactButton>
      </div>
    </ContentWrapper>
  );
}

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Check, type LucideIcon } from "lucide-react";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import {
  FaqContainer,
  GeoSummary,
  IntroBox,
  ProseColumns,
  Typo,
} from "@/components/ui";
import { ContactButton, InternalLink } from "@/components/buttons";
import { OfferCard } from "@/components/cards";
import IconTitle from "../icon-title";
import FeatureGrid from "./feature-grid";

// Gemeinsamer Aufbau der Feature-Seiten unter /managed-claude/ai-gateway.
// Inhalt und Mock-Screenshot bringt jede Seite selbst mit.

interface FeaturePageProps {
  slug: string;
  name: string;
  h1: string;
  summary: ReactNode;
  mock: ReactNode;
  uses: { icon: LucideIcon; title: string; text: ReactNode }[];
  usesHeadline: string;
  /** Was sich für das Team ändert: Nutzen, nicht der technische Weg */
  outcomes: { title: string; text: string }[];
  outcomesHeadline: string;
  /** Mock neben den Ergebnissen */
  aside: ReactNode;
  control: { title: string; text: ReactNode }[];
  controlHeadline: string;
  /** Vertiefende Beiträge zum Thema. Nur Seiten, die es schon gibt. */
  articles?: { href: string; title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaText: string;
}

export function featureMetadata(slug: string, title: string, description: string): Metadata {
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
          url: `/og?title=${encodeURIComponent(title)}&eyebrow=${encodeURIComponent("Private Claude AI Gateway")}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    alternates: { canonical: `/managed-claude/ai-gateway${slug ? `/${slug}` : ""}` },
  };
}

export default function FeaturePage(props: FeaturePageProps) {
  return (
    <>
      <ContentWrapper isFirstSection>
        <IntroBox textCentered size="small">
          <IntroBox.PreHeadline>Private Claude AI Gateway · {props.name}</IntroBox.PreHeadline>
        </IntroBox>
        <Typo.H1 className="mx-auto max-w-4xl text-center text-balance">{props.h1}</Typo.H1>
        <GeoSummary align="center">{props.summary}</GeoSummary>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <ContactButton icon="chat">Live-Demo vereinbaren</ContactButton>
          <InternalLink href="/managed-claude/ai-gateway">Alle Funktionen des AI Gateways</InternalLink>
        </div>
        <div className="relative isolate mx-auto mt-14 max-w-5xl lg:mt-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-[5%] -top-10 bottom-[10%] -z-10 rounded-[4rem] bg-gradient-to-b from-primary-200/70 via-primary-100/40 to-transparent blur-3xl"
          />
          {props.mock}
        </div>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.Headline className="text-balance">{props.usesHeadline}</IntroBox.Headline>
        </IntroBox>
        <ProseColumns cols={3} className="mx-auto max-w-6xl">
          {props.uses.map(({ icon, title, text }) => (
            <ProseColumns.Item key={title} title={<IconTitle icon={icon}>{title}</IconTitle>}>
              {text}
            </ProseColumns.Item>
          ))}
        </ProseColumns>
      </ContentWrapper>

      <ContentWrapper>
        <SimpleGrid cols={2} className="items-center gap-12">
          <div>
            <IntroBox textCentered={false} size="wide">
              <IntroBox.PreHeadline>Das erreichen Sie damit</IntroBox.PreHeadline>
              <IntroBox.Headline className="lg:text-4xl!">{props.outcomesHeadline}</IntroBox.Headline>
            </IntroBox>
            <ul className="space-y-6">
              {props.outcomes.map(({ title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                    <Check aria-hidden className="h-4 w-4" />
                  </span>
                  <div>
                    <Typo.H3 className="mt-1!">{title}</Typo.H3>
                    <Typo.Paragraph textColor="muted">{text}</Typo.Paragraph>
                  </div>
                </li>
              ))}
            </ul>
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
          <IntroBox.PreHeadline>Angebot</IntroBox.PreHeadline>
          <IntroBox.Headline className="text-balance">So kommen Sie zu {props.name}</IntroBox.Headline>
        </IntroBox>
        <SimpleGrid cols={3} className="gap-6">
          <OfferCard
            href="/contact"
            title="Erstgespräch"
            description={`Sie zeigen uns Ihre Aufgabe, wir sagen Ihnen, was mit ${props.name} möglich ist und was nicht.`}
            price="30 Minuten"
            linkLabel="Termin vereinbaren"
            highlight
          />
          <OfferCard
            href="/managed-claude/onboarding"
            title="AI Gateway einrichten"
            description="Die Grundlage für alle Funktionen, in höchstens einer Woche startklar. Zzgl. USt."
            price="1.500 € einmalig"
            linkLabel="Zum Onboarding"
          />
          <OfferCard
            href="/managed-claude/preise"
            title="Laufender Betrieb"
            description="Sie zahlen die Modellkosten nach Verbrauch. Was die Funktion bei Ihnen zusätzlich braucht, nennen wir vorab."
            price="0 € Lizenz pro Kopf"
            linkLabel="Zu den Preisen"
          />
        </SimpleGrid>
      </ContentWrapper>

      {props.articles && props.articles.length > 0 && (
        <ContentWrapper colorScheme="gray-light">
          <IntroBox textCentered>
            <IntroBox.Headline className="text-balance">Mehr zum Thema {props.name}</IntroBox.Headline>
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
          <IntroBox.Headline className="text-balance">Weitere Funktionen des AI Gateways</IntroBox.Headline>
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

      <ContentWrapper colorScheme="primary-darker">
        <IntroBox dark textCentered>
          <IntroBox.Headline className="text-balance">{props.ctaHeadline}</IntroBox.Headline>
          <IntroBox.Paragraph>{props.ctaText}</IntroBox.Paragraph>
        </IntroBox>
        <div className="flex justify-center">
          <ContactButton size="lg">Live-Demo vereinbaren</ContactButton>
        </div>
      </ContentWrapper>
    </>
  );
}

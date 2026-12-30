import type { ReactNode } from "react";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { FaqContainer, GeoSummary, IntroBox, TimelineAsSteps, TimelineAsStepsStep, Typo } from "@/components/ui";
import { OfferCard } from "@/components/cards";
import { ContactButton, InternalLink } from "@/components/buttons";
import FeatureTabs from "./feature-tabs";
import { FeatureCta } from "./feature-page";
import { featureHref } from "./features";

// Seite 3 von 3 je Integration: Money Page, wie man es kauft.
// Preise wie auf /managed-claude/preise. Kein Preis ohne Beleg.

interface OfferPageProps {
  slug: string;
  name: string;
  h1: string;
  summary: ReactNode;
  /** Dritte Preiskarte: was diese Integration zusätzlich kostet */
  extra: { title: string; text: string; price: string; href: string; linkLabel: string };
  /** Was wir im Erstgespräch zu diesem Thema klären */
  clarify: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaText: string;
}

export default function OfferPage(props: OfferPageProps) {
  return (
    <>
      <ContentWrapper isFirstSection>
        <IntroBox textCentered size="small">
          <IntroBox.PreHeadline>{props.name} · Angebot</IntroBox.PreHeadline>
        </IntroBox>
        <Typo.H1 className="mx-auto max-w-4xl text-center text-balance">{props.h1}</Typo.H1>
        <GeoSummary align="center">{props.summary}</GeoSummary>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <ContactButton icon="chat">Angebot anfragen</ContactButton>
          <InternalLink href={featureHref(props.slug, "use-cases")}>{`${props.name}: Use Cases`}</InternalLink>
        </div>
        <FeatureTabs slug={props.slug} active="angebot" />
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Preise</IntroBox.PreHeadline>
          <IntroBox.Headline className="text-balance">{props.name}: das kostet es</IntroBox.Headline>
          <IntroBox.Paragraph>Alle Preise zzgl. USt.</IntroBox.Paragraph>
        </IntroBox>
        <SimpleGrid cols={3} className="gap-6">
          <OfferCard
            href="/managed-claude/onboarding"
            title="Einrichtung"
            description="Das Private Claude AI Gateway ist die Grundlage für jede Integration, in höchstens einer Woche startklar."
            price="1.500 € einmalig"
            linkLabel="Zum Onboarding"
          />
          <OfferCard
            href="/managed-claude/preise"
            title="Nutzung"
            description="Sie zahlen die Modellkosten nach Verbrauch, ohne Lizenz pro Kopf. Limits in Euro setzen Sie selbst."
            price="nach Verbrauch"
            linkLabel="Preisliste und Rechner"
          />
          <OfferCard
            href={props.extra.href}
            title={props.extra.title}
            description={props.extra.text}
            price={props.extra.price}
            linkLabel={props.extra.linkLabel}
            highlight
          />
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper>
        <SimpleGrid cols={2} className="gap-12">
          {/* clip: die Schritte gleiten von rechts herein */}
          <div className="-mx-2 overflow-x-clip px-2">
            <IntroBox textCentered={false} size="wide">
              <IntroBox.PreHeadline>So kaufen Sie</IntroBox.PreHeadline>
              <IntroBox.Headline className="lg:text-4xl!">In vier Schritten zum Start</IntroBox.Headline>
            </IntroBox>
            <TimelineAsSteps>
              <TimelineAsStepsStep value={1}>
                <Typo.H3 className="mt-1!">Gespräch, 30 Minuten</Typo.H3>
                <Typo.Paragraph textColor="muted">
                  Sie zeigen uns Ihre Aufgabe. Wir sagen Ihnen, was möglich ist und was nicht.
                </Typo.Paragraph>
              </TimelineAsStepsStep>
              <TimelineAsStepsStep value={2}>
                <Typo.H3 className="mt-1!">Angebot nach drei Tagen</Typo.H3>
                <Typo.Paragraph textColor="muted">
                  Mit Festpreis, Schätzung des Verbrauchs und einem Vorschlag für Ihre Limits.
                </Typo.Paragraph>
              </TimelineAsStepsStep>
              <TimelineAsStepsStep value={3}>
                <Typo.H3 className="mt-1!">Einrichtung</Typo.H3>
                <Typo.Paragraph textColor="muted">
                  Wir richten das Gateway ein und liefern die Unterlagen für den Datenschutz.
                </Typo.Paragraph>
              </TimelineAsStepsStep>
              <TimelineAsStepsStep value={4} isLast>
                <Typo.H3 className="mt-1!">Start mit einer Aufgabe</Typo.H3>
                <Typo.Paragraph textColor="muted">
                  Ein kleiner Kreis beginnt. Weitere Personen und Aufgaben kommen dazu, wenn es läuft.
                </Typo.Paragraph>
              </TimelineAsStepsStep>
            </TimelineAsSteps>
          </div>
          <div>
            <IntroBox textCentered={false} size="wide">
              <IntroBox.PreHeadline>Vor dem Angebot</IntroBox.PreHeadline>
              <IntroBox.Headline className="lg:text-4xl!">Was wir mit Ihnen klären</IntroBox.Headline>
            </IntroBox>
            <div className="space-y-6">
              {props.clarify.map(({ title, text }) => (
                <div key={title}>
                  <Typo.H3 className="mt-0!">{title}</Typo.H3>
                  <Typo.Paragraph textColor="muted">{text}</Typo.Paragraph>
                </div>
              ))}
            </div>
          </div>
        </SimpleGrid>
      </ContentWrapper>

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer faqs={props.faqs} headline={`${props.name} kaufen: häufige Fragen`} />
        <Typo.Paragraph textColor="muted" className="mt-8 text-center">
          Mehr zur Funktion steht in der Beschreibung:{" "}
          <InternalLink href={featureHref(props.slug)} variant="underline">
            {props.name}
          </InternalLink>
          . Verträge und Speicherung erklärt die Seite{" "}
          <InternalLink href="/managed-claude/datenschutz" variant="underline">
            Datenschutz
          </InternalLink>
          .
        </Typo.Paragraph>
      </ContentWrapper>

      <FeatureCta headline={props.ctaHeadline} text={props.ctaText} />
    </>
  );
}

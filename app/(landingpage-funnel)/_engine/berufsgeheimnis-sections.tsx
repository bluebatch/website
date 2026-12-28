import { ContactButton, ContactChannel } from "@/components/buttons";
import { SimpleCard } from "@/components/cards";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { TimelineAsSteps, TimelineAsStepsStep, Typo } from "@/components/ui";

// Abschnitte im Aufbau von /sensitiv-ai für die Zielgruppen-Fassungen
// (/claude-anwaelte, /claude-healthcare): drei Karten zum Setup und die vier
// Schritte bis zum Zugang. /sensitiv-ai selbst bleibt unverändert.
// Keine Links nach außen (Sackgassen-Prinzip der Funnel-Seiten).

const CARD_IMAGES = [
  "/images/sensitiv-ai/claude-app.svg",
  "/images/sensitiv-ai/dsgvo.svg",
  "/images/sensitiv-ai/stgb-203.svg",
];

const STEP_IMAGES = [
  "/images/sensitiv-ai/step-1-erstgespraech.svg",
  "/images/sensitiv-ai/step-2-vertraege.svg",
  "/images/sensitiv-ai/step-3-einrichtung.svg",
  "/images/sensitiv-ai/step-4-config.svg",
];

interface TextBlock {
  title: string;
  body: string;
}

/** Drei Karten: Claude, Datenschutz, Berufsgeheimnis (in dieser Reihenfolge). */
export function SetupCards({
  headline,
  intro,
  cards,
}: {
  headline: string;
  intro: string;
  cards: [TextBlock, TextBlock, TextBlock];
}) {
  return (
    <ContentWrapper colorScheme="gray-light">
      <div className="mx-auto max-w-3xl text-center">
        <Typo.H2>{headline}</Typo.H2>
        <Typo.Paragraph>{intro}</Typo.Paragraph>
      </div>
      <SimpleGrid cols={3} className="mt-12">
        {cards.map((card, i) => (
          <SimpleCard key={card.title} align="left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={CARD_IMAGES[i]}
              alt=""
              className="mb-5 h-40 w-full rounded-xl object-cover"
            />
            <Typo.H3>{card.title}</Typo.H3>
            <Typo.Paragraph>{card.body}</Typo.Paragraph>
          </SimpleCard>
        ))}
      </SimpleGrid>
    </ContentWrapper>
  );
}

/** Vier Schritte: Erstgespräch, Verträge, Einrichtung, Start. */
export function AccessSteps({
  steps,
}: {
  steps: [TextBlock, TextBlock, TextBlock, TextBlock];
}) {
  return (
    <ContentWrapper colorScheme="white">
      <div className="mx-auto max-w-3xl text-center">
        <Typo.H2>So bekommen Sie Zugang</Typo.H2>
        <Typo.Paragraph>
          Von der ersten Frage bis zur laufenden Nutzung, in vier Schritten.
        </Typo.Paragraph>
      </div>

      <div className="mx-auto mt-12 max-w-4xl">
        <TimelineAsSteps>
          {steps.map((step, i) => (
            <TimelineAsStepsStep
              key={step.title}
              value={i + 1}
              isLast={i === steps.length - 1}
            >
              <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:gap-8">
                <div className="order-2 md:order-1 md:flex-1">
                  <Typo.H3 className="mt-1!">{step.title}</Typo.H3>
                  <Typo.Paragraph>{step.body}</Typo.Paragraph>
                </div>
                <div className="order-1 md:order-2 md:flex md:flex-1 md:justify-end">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={STEP_IMAGES[i]}
                    alt=""
                    className="mx-auto w-full max-w-[180px] rounded-2xl shadow-sm md:mx-0 md:w-auto md:max-w-[220px]"
                  />
                </div>
              </div>
            </TimelineAsStepsStep>
          ))}
        </TimelineAsSteps>
      </div>

      <div className="mt-14 flex justify-center">
        <ContactButton
          channels={[ContactChannel.Meeting, ContactChannel.Mail]}
          icon="chat"
          className="rounded-full"
        >
          Kontakt aufnehmen
        </ContactButton>
      </div>
    </ContentWrapper>
  );
}

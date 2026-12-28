import type { Metadata } from "next";
import FunnelPage from "../_engine/funnel-page";
import { AccessSteps, SetupCards } from "../_engine/berufsgeheimnis-sections";
import { ClosingCta, PRIVATE_CLAUDE_FAQ } from "../_engine/private-claude-sections";
import { ContentWrapper } from "@/components/layout";
import { FaqContainer } from "@/components/ui";
import AnwaelteFunnel from "./funnel";
import AnwaelteUseCases from "./use-cases";

// Ads-Einstieg für die Meta-Kampagne claude-anwaelte (anwaelte-r0002). Aufbau wie
// /sensitiv-ai, Inhalte für Anwaltskanzleien mit Schwerpunkt actaport.
// Berufsrecht: siehe /branchen/anwaelte/ki-anwaltskanzlei-43e-brao.

const description =
  "Claude für Anwaltskanzleien: Vertrag nach § 43e BRAO, Betrieb in Frankfurt, Anbindung an actaport oder RA-MICRO. In 3 Fragen prüfen, ob es zu Ihrer Kanzlei passt.";

export const metadata: Metadata = {
  title: "Claude für Anwälte: § 43e BRAO und actaport | Bluebatch",
  description,
  openGraph: {
    title: "Claude für Anwälte",
    description,
    type: "website",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/og?title=Claude%20f%C3%BCr%20Anw%C3%A4lte&eyebrow=Private%20Claude",
        width: 1200,
        height: 630,
        alt: "Claude für Anwälte",
      },
    ],
  },
  alternates: { canonical: "/claude-anwaelte" },
  robots: { index: false },
};

const facts = [
  { bold: "§ 43e BRAO:", rest: "Vertrag in Textform mit Verschwiegenheitsverpflichtung." },
  { bold: "actaport und RA-MICRO:", rest: "Wir verbinden Claude mit Ihrer Kanzleisoftware." },
  { bold: "Frankfurt und EU:", rest: "Betrieb und Verarbeitung, kein Training mit Ihren Daten." },
  { bold: "Inkl. Einrichtung,", rest: "wir setzen es sauber für Sie auf." },
];

const faqs = [
  PRIVATE_CLAUDE_FAQ.wasIstDas,
  {
    question: "Reicht ein AV-Vertrag für KI in der Kanzlei?",
    answer:
      "Nein. § 43e BRAO verlangt zusätzlich einen Vertrag in Textform mit Verschwiegenheitsverpflichtung und Belehrung über die Strafbarkeit. Beides bekommen Sie von uns, bevor Sie mit Mandatsdaten starten.",
  },
  {
    question: "Brauche ich die Einwilligung meiner Mandanten?",
    answer:
      "Wenn die Dienstleistung unmittelbar einem einzelnen Mandat dient, verlangt § 43e Abs. 5 BRAO die Einwilligung des Mandanten. Für interne Aufgaben ohne Mandatsbezug gilt das nicht. Die Einordnung trifft Ihre Kanzlei, wir richten Claude passend dazu ein.",
  },
  {
    question: "Müssen wir actaport ersetzen oder umstellen?",
    answer:
      "Nein. actaport bleibt Ihr führendes System. Wir binden Claude über die Schnittstelle an und testen gemeinsam mit Ihnen. Den Festpreis dafür nennen wir nach dem Erstgespräch.",
  },
  {
    question: "Schreibt Claude unsere Schriftsätze?",
    answer:
      "Claude liefert Entwürfe, Zusammenfassungen und Vorschläge für Fristen. Prüfen, entscheiden und unterschreiben tun Sie, wie bei jeder Zuarbeit.",
  },
  PRIVATE_CLAUDE_FAQ.datenort,
  PRIVATE_CLAUDE_FAQ.kosten,
];

export default function Page() {
  return (
    <>
      <FunnelPage
        preHeadline="Claude für Anwaltskanzleien"
        headline="Claude nutzen, auch mit Mandatsdaten."
        description="Claude für Ihre Kanzlei, vertraglich nach § 43e BRAO abgesichert und auf Wunsch mit actaport verbunden. In 3 kurzen Fragen finden Sie heraus, ob es zu Ihnen passt."
        facts={facts}
        image={{
          src: "/images/claude-cowork.png",
          alt: "Claude für Anwaltskanzleien einrichten",
        }}
        startLabel="Fragebogen starten"
      >
        <AnwaelteFunnel />
      </FunnelPage>

      <AnwaelteUseCases />

      <SetupCards
        headline="Claude auf einem sauberen Fundament"
        intro="Mandatsgeheimnis und KI schließen sich nicht aus, wenn Technik und Verträge stimmen."
        cards={[
          {
            title: "Claude für die Kanzlei",
            body: "Sie nutzen Claude in einer eigenen, verwalteten Umgebung statt über private Konten. Mit klaren Zugriffsrechten und, wenn Sie möchten, angebunden an actaport oder RA-MICRO.",
          },
          {
            title: "DSGVO",
            body: "Der Betrieb läuft in Frankfurt, die Verarbeitung in der EU. Mit Auftragsverarbeitungsvertrag und ohne Nutzung Ihrer Inhalte zum Training.",
          },
          {
            title: "§ 43e BRAO und § 203 StGB",
            body: "Ein AV-Vertrag allein reicht für Mandatsdaten nicht. Sie bekommen zusätzlich den Vertrag in Textform mit Verschwiegenheitsverpflichtung und Belehrung über § 203 StGB.",
          },
        ]}
      />

      <AccessSteps
        steps={[
          {
            title: "Erstgespräch",
            body: "Wir klären, wie Ihre Kanzlei arbeitet, welche Software Sie nutzen und wo Claude zuerst hilft.",
          },
          {
            title: "Verträge: DSGVO und § 43e BRAO",
            body: "Sie erhalten den AV-Vertrag und den Vertrag mit Verschwiegenheitsverpflichtung, bevor Mandatsdaten fließen.",
          },
          {
            title: "Einrichtung und Anbindung",
            body: "Wir richten Ihre Umgebung ein und verbinden auf Wunsch actaport oder RA-MICRO, mit klar abgegrenzten Rechten.",
          },
          {
            title: "Testen und loslegen",
            body: "Wir testen an echten Fällen, danach arbeitet Ihr Team mit Claude.",
          },
        ]}
      />

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer
          headline="Häufige Fragen"
          intro="Was Kanzleien vor dem Start fragen."
          faqs={faqs}
        />
      </ContentWrapper>

      <ClosingCta
        headline="Claude in Ihrer Kanzlei sehen?"
        text="In einem kurzen Gespräch zeigen wir Ihnen, wie Claude mit Ihrer Kanzleisoftware arbeitet und was der Start kostet."
      />
    </>
  );
}

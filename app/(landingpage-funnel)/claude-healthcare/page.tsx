import type { Metadata } from "next";
import FunnelPage from "../_engine/funnel-page";
import { AccessSteps, SetupCards } from "../_engine/berufsgeheimnis-sections";
import { ClosingCta, PRIVATE_CLAUDE_FAQ } from "../_engine/private-claude-sections";
import { ContentWrapper } from "@/components/layout";
import { FaqContainer } from "@/components/ui";
import HealthcareFunnel from "./funnel";
import HealthcareUseCases from "./use-cases";

// Ads-Einstieg für die Meta-Kampagne claude-healthcare (healthcare-r0002). Aufbau
// wie /sensitiv-ai, Inhalte für Arztpraxen, Zahnarztpraxen und kleine MVZ.
// Grenzen: keine Heilversprechen, keine Diagnosen. § 393 SGB V (C5-Testat für
// Gesundheitsdaten in der Cloud) wird offen angesprochen, nicht als erfüllt
// behauptet.

const description =
  "Claude für Arztpraxen, Zahnarztpraxen und MVZ: Verschwiegenheitsverpflichtung nach § 203 StGB, AV-Vertrag, Betrieb in Frankfurt. In 3 Fragen prüfen, ob es passt.";

export const metadata: Metadata = {
  title: "Claude für Arztpraxen und MVZ: § 203 StGB | Bluebatch",
  description,
  openGraph: {
    title: "Claude für Praxen und MVZ",
    description,
    type: "website",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/og?title=Claude%20f%C3%BCr%20Praxen%20und%20MVZ&eyebrow=Private%20Claude",
        width: 1200,
        height: 630,
        alt: "Claude für Praxen und MVZ",
      },
    ],
  },
  alternates: { canonical: "/claude-healthcare" },
  robots: { index: false },
};

const facts = [
  { bold: "§ 203 StGB:", rest: "Wir verpflichten uns schriftlich zur Verschwiegenheit." },
  { bold: "Frankfurt und EU:", rest: "Betrieb und Verarbeitung, kein Training mit Ihren Daten." },
  { bold: "Ihr Team entscheidet:", rest: "Claude entwirft, Sie prüfen und geben frei." },
  { bold: "Inkl. Einrichtung,", rest: "wir setzen es sauber für Sie auf." },
];

const faqs = [
  PRIVATE_CLAUDE_FAQ.wasIstDas,
  {
    question: "Dürfen wir Patientendaten mit Claude verarbeiten?",
    answer:
      "Das hängt von der Aufgabe und von Ihrer Praxis ab. Die Basis sind AV-Vertrag und Verschwiegenheitsverpflichtung nach § 203 StGB. Für Gesundheitsdaten in der Cloud kommt § 393 SGB V dazu. Wir klären das mit Ihnen, bevor Patientendaten verarbeitet werden.",
  },
  {
    question: "Was ist mit § 393 SGB V und dem C5-Testat?",
    answer:
      "Leistungserbringer der gesetzlichen Krankenversicherung dürfen Sozial- und Gesundheitsdaten nur dann in der Cloud verarbeiten, wenn unter anderem ein C5-Testat vorliegt. Welche Ihrer Aufgaben darunter fallen, prüfen wir vor dem Start. Aufgaben ohne Patientendaten, etwa QM-Handbuch oder Dienstanweisungen, sind davon nicht betroffen.",
  },
  {
    question: "Stellt Claude Diagnosen?",
    answer:
      "Nein. Claude übernimmt Schreibarbeit und Organisation. Medizinische Entscheidungen treffen allein Sie.",
  },
  PRIVATE_CLAUDE_FAQ.datenort,
  PRIVATE_CLAUDE_FAQ.kosten,
];

export default function Page() {
  return (
    <>
      <FunnelPage
        preHeadline="Claude für Praxen und MVZ"
        headline="Weniger Papierkram in der Praxis."
        description="Claude für Arztpraxen, Zahnarztpraxen und kleine MVZ, mit Verschwiegenheitsverpflichtung und AV-Vertrag. In 3 kurzen Fragen finden Sie heraus, ob es zu Ihnen passt."
        facts={facts}
        image={{
          src: "/images/claude-cowork.png",
          alt: "Claude für Arztpraxen und MVZ einrichten",
        }}
        startLabel="Fragebogen starten"
      >
        <HealthcareFunnel />
      </FunnelPage>

      <HealthcareUseCases />

      <SetupCards
        headline="Claude auf einem sauberen Fundament"
        intro="Schweigepflicht und KI gehen zusammen, wenn Technik, Verträge und Einsatzbereich stimmen."
        cards={[
          {
            title: "Claude für das Praxisteam",
            body: "Sie nutzen Claude in einer eigenen, verwalteten Umgebung statt über private Konten. Mit klaren Zugriffsrechten und auf Basis Ihrer eigenen Dokumente.",
          },
          {
            title: "DSGVO",
            body: "Gesundheitsdaten sind nach Art. 9 DSGVO besonders geschützt. Der Betrieb läuft in Frankfurt, die Verarbeitung in der EU, mit AV-Vertrag und ohne Nutzung Ihrer Inhalte zum Training.",
          },
          {
            title: "§ 203 StGB",
            body: "Die ärztliche Schweigepflicht gilt auch gegenüber Dienstleistern. Wir verpflichten uns deshalb schriftlich zur Verschwiegenheit, als mitwirkende Person nach § 203 StGB.",
          },
        ]}
      />

      <AccessSteps
        steps={[
          {
            title: "Erstgespräch",
            body: "Wir klären, wo in Ihrer Praxis die meiste Schreibarbeit anfällt und welche Daten dabei im Spiel sind.",
          },
          {
            title: "Verträge und Datenrahmen",
            body: "Sie erhalten AV-Vertrag und Verschwiegenheitsverpflichtung. Gemeinsam legen wir fest, welche Daten Claude verarbeiten darf.",
          },
          {
            title: "Einrichtung",
            body: "Wir richten Ihre Umgebung ein und hinterlegen Ihre Vorlagen und Dokumente.",
          },
          {
            title: "Testen und loslegen",
            body: "Ihr Team startet mit einer Aufgabe, zum Beispiel dem QM-Handbuch. Weitere kommen Schritt für Schritt dazu.",
          },
        ]}
      />

      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer
          headline="Häufige Fragen"
          intro="Was Praxen und MVZ vor dem Start fragen."
          faqs={faqs}
        />
      </ContentWrapper>

      <ClosingCta
        headline="Claude in Ihrer Praxis sehen?"
        text="In einem kurzen Gespräch zeigen wir Ihnen, welche Aufgaben sich eignen, was rechtlich zu klären ist und was der Start kostet."
      />
    </>
  );
}

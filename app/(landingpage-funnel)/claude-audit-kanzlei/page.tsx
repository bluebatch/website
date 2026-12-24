import type { Metadata } from "next";
import FunnelPage from "../_engine/funnel-page";
import { AuditAreas, AuditSteps } from "../_engine/claude-audit-sections";
import { ClosingCta, CompareSection } from "../_engine/private-claude-sections";
import { ContentWrapper } from "@/components/layout";
import { FaqContainer } from "@/components/ui";
import { AuditReportMock } from "@/components/mockups";
import {
  CLAUDE_AUDIT_FAQ,
  CLAUDE_AUDIT_PRICE,
  CLAUDE_AUDIT_PRICE_NOTE,
} from "@/lib/claude-audit";
import KanzleiAuditFunnel from "./funnel";

// Ads-Einstieg für Steuerberater und Rechtsanwälte. Angebot und Preis kommen
// aus lib/claude-audit.ts. Keine Rechtsberatung: Wir prüfen die Technik und ob
// Verträge vorliegen, die rechtliche Bewertung bleibt bei der Kanzlei.

const description =
  "Claude Audit für Kanzleien: Konten, Connectors und Datenwege geprüft, Bericht mit Maßnahmenliste. 1.000 € Festpreis zzgl. USt. In 3 Fragen prüfen.";

export const metadata: Metadata = {
  title: "Claude Audit für Kanzleien | Bluebatch",
  description,
  openGraph: {
    title: "Claude Audit für Kanzleien",
    description,
    type: "website",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/og?title=Claude%20Audit%20f%C3%BCr%20Kanzleien&eyebrow=Claude%20Audit",
        width: 1200,
        height: 630,
        alt: "Claude Audit für Kanzleien",
      },
    ],
  },
  alternates: { canonical: "/claude-audit-kanzlei" },
  robots: { index: false },
};

const facts = [
  { bold: "Konten", rest: "im Überblick, auch private." },
  { bold: "Connectors", rest: "zu Postfach und Ablage geprüft." },
  { bold: "Datenwege", rest: "geprüft: Training, Aufbewahrung, Verträge." },
  { bold: "Bericht", rest: "mit Befunden nach Dringlichkeit." },
];

const faqs = [
  CLAUDE_AUDIT_FAQ.kosten,
  CLAUDE_AUDIT_FAQ.umfang,
  {
    question: "Sehen Sie dabei Mandantendaten?",
    answer:
      "Für die Prüfung brauchen wir keine. Wir sehen uns Einstellungen, Verbindungen und Konten an, keine Akten und keine Chats. Weil sich ein Blick darauf bei einer Bildschirmfreigabe nie ganz ausschließen lässt, klären wir die Verschwiegenheit vor dem Termin schriftlich.",
  },
  {
    question: "Bestätigen Sie uns, dass wir § 203 StGB einhalten?",
    answer:
      "Nein, das wäre Rechtsberatung. Wir zeigen Ihnen, welche Dienste Mandantendaten erreichen können und welche Verträge dazu vorliegen oder fehlen. Die rechtliche Bewertung treffen Sie, bei Bedarf mit Ihrer Kammer oder Ihrem Datenschutzbeauftragten.",
  },
  CLAUDE_AUDIT_FAQ.zugriff,
  CLAUDE_AUDIT_FAQ.grenzen,
];

export default function Page() {
  return (
    <>
      <FunnelPage
        variant="mobile-first"
        preHeadline="Claude Audit für Kanzleien"
        headline="Claude ist schon in Ihrer Kanzlei. Aber wie sicher?"
        description="Wir prüfen, wer Claude nutzt, worauf es zugreift und wohin Daten gehen. Danach wissen Sie, was Sie ändern müssen."
        facts={facts}
        offer={{
          price: CLAUDE_AUDIT_PRICE,
          title: "Claude Audit",
          label: `${CLAUDE_AUDIT_PRICE_NOTE} Prüfung, Bericht und Abschlussgespräch.`,
        }}
        media={<AuditReportMock />}
        startLabel="In 3 Fragen prüfen"
      >
        <KanzleiAuditFunnel />
      </FunnelPage>

      <AuditAreas headline="Vier Bereiche, ein Bericht" />

      <CompareSection
        preHeadline="Warum ein Audit"
        headline="Vom Bauchgefühl zur Liste"
        before={{
          title: "Heute oft",
          items: [
            "Niemand weiß genau, wer Claude nutzt",
            "Private Konten neben dem Kanzleikonto",
            "Connectors ohne bewusste Freigabe",
            "Unklar, welche Verträge vorliegen",
          ],
        }}
        after={{
          title: "Nach dem Audit",
          items: [
            "Überblick über Konten und Zugriffe",
            "Datenwege je Konto beschrieben",
            "Fehlende Verträge benannt",
            "Maßnahmen nach Dringlichkeit sortiert",
          ],
        }}
      />

      <AuditSteps />

      <ContentWrapper colorScheme="white" bodyWidth="small">
        <FaqContainer
          headline="Häufige Fragen"
          intro="Was Kanzleien vor dem Audit fragen."
          faqs={faqs}
        />
      </ContentWrapper>

      <ClosingCta
        headline="Claude in Ihrer Kanzlei prüfen lassen?"
        text="Im Vorgespräch klären wir, wie Ihre Kanzlei Claude nutzt, und legen den Umfang fest. Danach entscheiden Sie."
      />
    </>
  );
}

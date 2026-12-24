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
import ClaudeCodeAuditFunnel from "./funnel";

// Ads-Einstieg für IT- und Entwicklungsleitung. Angebot und Preis kommen aus
// lib/claude-audit.ts, die Zahlen zu skills.sh aus dem JFrog-Bericht:
// https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/

const description =
  "Claude Code Audit für Entwicklungsteams: Skills, MCP-Server und Rechte geprüft, Bericht mit Maßnahmenliste. 1.000 € Festpreis zzgl. USt. In 3 Fragen prüfen.";

export const metadata: Metadata = {
  title: "Claude Code Audit für Entwicklungsteams | Bluebatch",
  description,
  openGraph: {
    title: "Claude Code Audit für Entwicklungsteams",
    description,
    type: "website",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/og?title=Claude%20Code%20Audit%20f%C3%BCr%20Entwicklungsteams&eyebrow=Claude%20Audit",
        width: 1200,
        height: 630,
        alt: "Claude Code Audit für Entwicklungsteams",
      },
    ],
  },
  alternates: { canonical: "/claude-code-audit" },
  robots: { index: false },
};

const facts = [
  { bold: "Skills und Plugins", rest: "auf Herkunft und Befehle geprüft." },
  { bold: "MCP-Server", rest: "auf Rechte und Zugangsdaten geprüft." },
  { bold: "Freigaben", rest: "geprüft: Was läuft ohne Rückfrage?" },
  { bold: "Bericht", rest: "mit Befunden nach Dringlichkeit." },
];

const faqs = [
  CLAUDE_AUDIT_FAQ.kosten,
  CLAUDE_AUDIT_FAQ.umfang,
  {
    question: "Prüfen Sie auch unseren Quellcode?",
    answer:
      "Nein. Wir prüfen die Einrichtung von Claude Code: Skills, Plugins, MCP-Server, Hooks, Freigaben und Einstellungen, auch die Dateien im Ordner .claude Ihrer Projekte. Ein Review Ihrer Anwendung ist nicht enthalten.",
  },
  {
    question: "Gilt das auch für Cursor oder Codex?",
    answer:
      "Der Schwerpunkt liegt auf Claude. Skills liegen oft in gemeinsamen Ordnern, die mehrere Agenten lesen. Diese Ordner sehen wir uns mit an.",
  },
  CLAUDE_AUDIT_FAQ.zugriff,
  CLAUDE_AUDIT_FAQ.grenzen,
  CLAUDE_AUDIT_FAQ.notfall,
];

export default function Page() {
  return (
    <>
      <FunnelPage
        variant="mobile-first"
        preHeadline="Claude Code Audit"
        headline="Wissen Sie, welche Skills auf Ihren Rechnern laufen?"
        description="Im Dezember 2026 standen schädliche Skills ganz oben auf skills.sh. Wir prüfen, was Ihr Team in Claude Code installiert hat und was es darf."
        facts={facts}
        offer={{
          price: CLAUDE_AUDIT_PRICE,
          title: "Claude Audit",
          label: `${CLAUDE_AUDIT_PRICE_NOTE} Prüfung, Bericht und Abschlussgespräch.`,
        }}
        media={<AuditReportMock />}
        startLabel="In 3 Fragen prüfen"
      >
        <ClaudeCodeAuditFunnel />
      </FunnelPage>

      <AuditAreas headline="Vier Bereiche, ein Bericht" />

      <CompareSection
        preHeadline="Warum jetzt"
        headline="Ein Skill ist Code, kein Dokument"
        before={{
          title: "Ohne Überblick",
          items: [
            "Jeder installiert Skills nach Rangliste und Bauchgefühl",
            "Ein Skill kann Befehle vorab freigeben",
            "MCP-Server laufen mit persönlichen Zugangsdaten",
            "Gelöschte Skills bleiben auf den Rechnern liegen",
          ],
        }}
        after={{
          title: "Nach dem Audit",
          items: [
            "Liste aller geprüften Skills mit Herkunft",
            "Klare Empfehlung: behalten, ändern, entfernen",
            "Vorschlag für zentrale Einstellungen in Claude Code",
            "Maßnahmen nach Dringlichkeit sortiert",
          ],
        }}
      />

      <AuditSteps />

      <ContentWrapper colorScheme="white" bodyWidth="small">
        <FaqContainer
          headline="Häufige Fragen"
          intro="Was Entwicklungsteams vor dem Audit fragen."
          faqs={faqs}
        />
      </ContentWrapper>

      <ClosingCta
        headline="Claude Code prüfen lassen?"
        text="Im Vorgespräch klären wir, wie Ihr Team arbeitet, und legen den Umfang fest. Danach entscheiden Sie."
      />
    </>
  );
}

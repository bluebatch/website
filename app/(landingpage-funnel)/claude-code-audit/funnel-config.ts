import { Boxes, SquareTerminal, ListChecks } from "lucide-react";
import type { CheckFunnelConfig } from "../_engine/check-funnel";
import {
  CLAUDE_AUDIT_PRICE,
  CLAUDE_AUDIT_PRICE_NOTE,
  CLAUDE_AUDIT_RESULTS,
} from "@/lib/claude-audit";

// „Ja“ heißt überall: Es gibt etwas zu prüfen. „Nein“ führt zum Kontakt.
export const claudeCodeAuditCheck: CheckFunnelConfig = {
  contentName: "Claude Code Audit",
  questions: [
    {
      id: "nutzung",
      icon: SquareTerminal,
      title: "Arbeitet Ihr Team mit Claude Code?",
      subtitle: "Auch einzelne Entwickler oder ein Test zählen.",
      context:
        "Claude Code liest Dateien und führt Befehle auf dem Rechner aus. Was ein Skill anweist, läuft mit den Rechten des Nutzers.",
    },
    {
      id: "skills",
      icon: Boxes,
      title: "Kann jeder selbst Skills oder MCP-Server installieren?",
      subtitle: "Zum Beispiel aus skills.sh, GitHub oder einem Plugin-Marktplatz.",
      context:
        "Im Dezember 2026 fand JFrog rund 10.000 schädliche Skills auf skills.sh, viele unter den Namen bekannter Skills.",
    },
    {
      id: "uebersicht",
      icon: ListChecks,
      title: "Fehlt Ihnen eine Liste, was wo installiert ist?",
      subtitle: "Skills, Plugins, MCP-Server und Freigaben je Rechner.",
      context:
        "Wird ein Skill aus einem Verzeichnis gelöscht, bleibt er auf Ihren Rechnern trotzdem liegen.",
    },
  ],
  qualified: {
    title: "Dann lohnt sich das Audit.",
    body: "Schreiben Sie uns kurz, wie viele Personen mit Claude Code arbeiten. Wir melden uns für das Vorgespräch.",
    bullets: CLAUDE_AUDIT_RESULTS,
    priceNote: `${CLAUDE_AUDIT_PRICE} ${CLAUDE_AUDIT_PRICE_NOTE}`,
  },
  notQualified: {
    title: "Dann haben Sie vermutlich weniger Risiko.",
    body: "Ohne Claude Code oder mit klaren Freigaben ist das Audit oft nicht nötig. Wenn Sie unsicher sind, sprechen wir kurz darüber.",
    cta: "Kurz beraten lassen",
  },
};

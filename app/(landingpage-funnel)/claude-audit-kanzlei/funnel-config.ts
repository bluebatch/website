import { FileLock2, Scale, UserRoundX } from "lucide-react";
import type { CheckFunnelConfig } from "../_engine/check-funnel";
import {
  CLAUDE_AUDIT_PRICE,
  CLAUDE_AUDIT_PRICE_NOTE,
  CLAUDE_AUDIT_RESULTS,
} from "@/lib/claude-audit";

// „Ja“ heißt überall: Es gibt etwas zu prüfen. „Nein“ führt zum Kontakt.
export const kanzleiAuditCheck: CheckFunnelConfig = {
  contentName: "Claude Audit Kanzlei",
  questions: [
    {
      id: "nutzung",
      icon: Scale,
      title: "Nutzt jemand in Ihrer Kanzlei Claude?",
      subtitle: "Auch zum Ausprobieren oder über ein privates Konto.",
      context:
        "Oft beginnt es mit einem einzelnen Konto. Für das Audit ist genau das wichtig: Wer nutzt was, und seit wann?",
    },
    {
      id: "mandantendaten",
      icon: FileLock2,
      title: "Könnten dabei Mandantendaten im Spiel sein?",
      subtitle: "Zum Beispiel Bescheide, Verträge, E-Mails oder Auswertungen.",
      context:
        "Mandantendaten fallen unter § 203 StGB. Dienstleister mit Zugang brauchen einen Vertrag in Textform, für Steuerberater nach § 62a StBerG, für Rechtsanwälte nach § 43e BRAO.",
    },
    {
      id: "ueberblick",
      icon: UserRoundX,
      title: "Fehlt Ihnen der Überblick über Konten und Freigaben?",
      subtitle: "Welche Konten es gibt und auf welche Ordner und Postfächer Claude zugreift.",
      context:
        "Connectors verbinden Claude mit Postfach, Ablage oder Kalender. Jede Verbindung sollte jemand bewusst freigegeben haben.",
    },
  ],
  qualified: {
    title: "Dann lohnt sich das Audit.",
    body: "Schreiben Sie uns kurz, wie groß Ihre Kanzlei ist. Wir melden uns für das Vorgespräch.",
    bullets: CLAUDE_AUDIT_RESULTS,
    priceNote: `${CLAUDE_AUDIT_PRICE} ${CLAUDE_AUDIT_PRICE_NOTE}`,
  },
  notQualified: {
    title: "Dann brauchen Sie das Audit wahrscheinlich nicht.",
    body: "Wenn Sie Claude erst einführen wollen, richten wir es mit Ihnen gleich richtig ein. Darüber sprechen wir gern kurz.",
    cta: "Kurz beraten lassen",
  },
};

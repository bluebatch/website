import { Lock, Scale, Sparkles } from "lucide-react";
import type { CheckFunnelConfig } from "../_engine/check-funnel";

// Passungs-Check für Anwaltskanzleien. Die Meta-Anzeigen (claude-anwaelte,
// anwaelte-r0002) versprechen „Prüfen Sie in 3 kurzen Fragen“.
export const anwaelteCheck: CheckFunnelConfig = {
  contentName: "Claude für Anwälte",
  questions: [
    {
      id: "kanzlei",
      icon: Scale,
      title: "Arbeiten Sie in einer Anwaltskanzlei?",
      subtitle:
        "Als Inhaber, Partner, angestellter Anwalt oder im Kanzleimanagement.",
      context:
        "Unser Angebot passt für Einzelkanzleien genauso wie für größere Einheiten. Ob Sie mit actaport, RA-MICRO oder einer anderen Kanzleisoftware arbeiten, klären wir im Gespräch.",
    },
    {
      id: "mandatsdaten",
      icon: Lock,
      title: "Soll KI auch mit Mandatsdaten arbeiten?",
      subtitle:
        "Zum Beispiel mit Akten, Schriftsätzen, beA-Nachrichten oder Verträgen.",
      context:
        "Mandatsdaten fallen unter § 203 StGB. § 43e BRAO verlangt für Dienstleister einen Vertrag in Textform mit Verschwiegenheitsverpflichtung. Ein privates KI-Konto hat das nicht.",
    },
    {
      id: "claude",
      icon: Sparkles,
      title: "Möchten Sie dafür Claude einsetzen?",
      subtitle: "Zentral für die Kanzlei, statt über private KI-Konten.",
      context:
        "Claude von Anthropic ist stark bei langen Dokumenten, Analysen und Entwürfen. Sie bekommen es in einer eigenen, verwalteten Umgebung, ohne Training mit Ihren Daten.",
    },
  ],
  qualified: {
    title: "Dafür haben wir ein Angebot.",
    body: "Wir richten Claude für Ihre Kanzlei ein, mit den Verträgen, die das Berufsrecht verlangt.",
    bullets: [
      "Vertrag nach § 43e BRAO mit Verschwiegenheitsverpflichtung, dazu AV-Vertrag",
      "Betrieb in Frankfurt, Verarbeitung in der EU, kein Training",
      "Anbindung an actaport oder RA-MICRO auf Wunsch",
      "Komplette Einrichtung durch uns",
    ],
  },
  notQualified: {
    title: "Dann passt vermutlich etwas anderes.",
    body: "Ohne Mandatsdaten geht es oft auch ohne den berufsrechtlichen Rahmen. Wenn Sie unsicher sind, sprechen wir kurz darüber, was zu Ihnen passt.",
    cta: "Kurz beraten lassen",
  },
};

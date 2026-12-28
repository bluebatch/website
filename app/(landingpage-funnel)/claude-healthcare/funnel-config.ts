import { Lock, Sparkles, Stethoscope } from "lucide-react";
import type { CheckFunnelConfig } from "../_engine/check-funnel";

// Passungs-Check für Arztpraxen, Zahnarztpraxen und MVZ. Die Meta-Anzeigen
// (claude-healthcare, healthcare-r0002) versprechen „Prüfen Sie in 3 kurzen
// Fragen“. Keine Heilversprechen, keine Aussagen zu Diagnosen.
export const healthcareCheck: CheckFunnelConfig = {
  contentName: "Claude für Praxen und MVZ",
  questions: [
    {
      id: "praxis",
      icon: Stethoscope,
      title: "Arbeiten Sie in einer Praxis oder einem MVZ?",
      subtitle:
        "Als Praxisinhaber, Ärztin oder Arzt, Zahnärztin oder Zahnarzt oder im Praxismanagement.",
      context:
        "Unser Angebot richtet sich an Arztpraxen, Zahnarztpraxen und kleine medizinische Versorgungszentren.",
    },
    {
      id: "patientendaten",
      icon: Lock,
      title: "Haben Sie Aufgaben mit sensiblen Daten?",
      subtitle:
        "Zum Beispiel Arztbriefe, Patientenanfragen, Berichte oder Personalunterlagen.",
      context:
        "Patientendaten fallen unter die ärztliche Schweigepflicht (§ 203 StGB) und sind nach Art. 9 DSGVO besonders geschützt. In private KI-Konten gehören sie nicht.",
    },
    {
      id: "claude",
      icon: Sparkles,
      title: "Möchten Sie dafür Claude einsetzen?",
      subtitle: "Zentral für das Praxisteam, statt über private KI-Konten.",
      context:
        "Claude von Anthropic ist stark bei Texten, Zusammenfassungen und eigenen Dokumenten. Sie bekommen es in einer eigenen, verwalteten Umgebung, ohne Training mit Ihren Daten.",
    },
  ],
  qualified: {
    title: "Dafür haben wir ein Angebot.",
    body: "Wir richten Claude für Ihre Praxis ein und klären vor dem Start, welche Daten Sie damit verarbeiten dürfen.",
    bullets: [
      "Verschwiegenheitsverpflichtung nach § 203 StGB und AV-Vertrag",
      "Betrieb in Frankfurt, Verarbeitung in der EU, kein Training",
      "Klärung der Cloud-Vorgaben nach § 393 SGB V vor dem Start",
      "Komplette Einrichtung durch uns",
    ],
  },
  notQualified: {
    title: "Dann passt vermutlich etwas anderes.",
    body: "Ohne sensible Daten reicht oft ein normales KI-Abo. Wenn Sie unsicher sind, sprechen wir kurz darüber, was zu Ihnen passt.",
    cta: "Kurz beraten lassen",
  },
};

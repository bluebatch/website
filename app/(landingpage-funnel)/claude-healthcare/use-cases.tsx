import { BookOpen, FileText, Inbox } from "lucide-react";
import { ClaudeDesktopMock } from "@/components/mockups";
import { UseCase, UseCaseSection } from "../_engine/private-claude-sections";

// Beispiele aus Praxis und MVZ: Schreibarbeit und Organisation, keine
// Diagnosen und keine Therapieempfehlungen. Alle Namen und Inhalte in den
// Fenstern sind erfunden.

const BANNER = "Praxis Muster · Private Claude";

const more = [
  "Anfragen von Kassen beantworten",
  "Dienstanweisungen und Aushänge",
  "Stellenanzeigen für MFA und ZFA",
  "Protokolle aus der Teambesprechung",
];

export default function HealthcareUseCases() {
  return (
    <UseCaseSection
      preHeadline="Zum Beispiel in Praxis und MVZ"
      headline="So entlastet Claude Ihr Praxisteam"
      intro="Drei Aufgaben, die täglich Zeit kosten. Claude bereitet vor, Ihr Team prüft und gibt frei."
      more={more}
    >
      <UseCase
        icon={BookOpen}
        label="Praxiswissen"
        title="Antworten aus Ihrem QM-Handbuch"
        text="Claude durchsucht Ihre eigenen Dokumente, etwa QM-Handbuch, Hygieneplan und Abläufe, und nennt die Fundstelle. Gut für neue Kolleginnen und Kollegen, und ein Einstieg ganz ohne Patientendaten."
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Was muss ich tun, wenn die Kühlschranktemperatur abweicht?
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>
            QM-Handbuch durchsucht
          </ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>So steht es in Ihrem QM-Handbuch, Kapitel 6.3:</p>
            <ul>
              <li>Abweichung mit Uhrzeit im Protokoll eintragen.</li>
              <li>Betroffene Ware kennzeichnen und nicht verwenden.</li>
              <li>Praxismanagement informieren, Formular F-12 ausfüllen.</li>
            </ul>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>

      <UseCase
        icon={Inbox}
        label="Posteingang"
        title="Anfragen vorsortiert, Antworten vorbereitet"
        text="Terminwünsche, Rückfragen, Post von Kassen: Claude sortiert vor und entwirft Antworten. Medizinische Fragen gehen an Sie, verschickt wird nur, was Ihr Team freigibt."
        reverse
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Sortier die Mails von heute vor und entwirf die Antworten.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>31 E-Mails gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Übersicht:</p>
            <ul>
              <li>
                <strong>14 Terminwünsche:</strong> Antworten sind entworfen.
              </li>
              <li>
                <strong>9 organisatorische Fragen:</strong> Antworten sind
                entworfen.
              </li>
              <li>
                <strong>5 medizinische Fragen:</strong> ohne Entwurf, bitte
                ärztlich ansehen.
              </li>
              <li>
                <strong>3 Schreiben von Kassen:</strong> liegen im Ordner
                Kassen.
              </li>
            </ul>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>

      <UseCase
        icon={FileText}
        label="Arztbriefe und Berichte"
        title="Der Entwurf steht, Sie prüfen"
        text="Claude formuliert Arztbriefe und Berichte aus Ihren Notizen, in Ihrem Aufbau. Inhaltlich entscheiden, ergänzen und unterschreiben Sie. Ob und wie Patientendaten dafür verarbeitet werden, klären wir vor dem Start."
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Mach aus meinen Notizen einen Arztbrief nach unserer Vorlage.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>
            2 Dateien gelesen · Notizen, Briefvorlage
          </ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>
              Der Entwurf liegt als <strong>Arztbrief Entwurf.docx</strong> im
              Ordner.
            </p>
            <p>
              In den Notizen fehlt das Datum der letzten Kontrolle. Die Stelle
              habe ich markiert und nichts ergänzt.
            </p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>
    </UseCaseSection>
  );
}

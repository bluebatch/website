import { FileText, FolderOpen, Inbox } from "lucide-react";
import { ClaudeDesktopMock } from "@/components/mockups";
import { UseCase, UseCaseSection } from "../_engine/private-claude-sections";

// Beispiele aus der Anwaltskanzlei, actaport zuerst (Schwerpunkt der Anzeigen).
// Claude bereitet vor, geprüft und unterschrieben wird in der Kanzlei.
// Aktenzeichen, Namen und Zahlen in den Fenstern sind erfunden.

const BANNER = "Muster Rechtsanwälte · Private Claude";

const more = [
  "Mandantenbriefe entwerfen",
  "Verträge vergleichen",
  "Akten für die Übergabe zusammenfassen",
  "Fragen aus dem Kanzleihandbuch beantworten",
];

export default function AnwaelteUseCases() {
  return (
    <UseCaseSection
      preHeadline="Zum Beispiel mit actaport"
      headline="So arbeitet Ihre Kanzlei mit Claude"
      intro="Drei Aufgaben, die jeden Tag anfallen. Claude bereitet vor, Sie und Ihr Team prüfen und entscheiden."
      more={more}
    >
      <UseCase
        icon={FolderOpen}
        label="Claude mit actaport"
        title="Die Akte befragen, statt sie zu durchsuchen"
        text="Wir binden actaport über die Schnittstelle an. Claude liest die Akte und fasst den Stand zusammen, ohne Copy-Paste zwischen Kanzleisoftware und Browser. actaport bleibt Ihr führendes System."
        note="Festpreis für die Anbindung nach dem Erstgespräch. RA-MICRO binden wir ebenfalls an."
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Was ist der Stand in der Akte 118/26 Muster ./. Beispiel GmbH?
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>
            actaport · 23 Dokumente gelesen
          </ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>Kurzfassung:</p>
            <ul>
              <li>
                <strong>Zuletzt:</strong> Klageerwiderung der Gegenseite vom
                14.01. eingegangen.
              </li>
              <li>
                <strong>Offen:</strong> Replik, notierte Frist 11.02.
              </li>
              <li>
                <strong>Es fehlt:</strong> das Abnahmeprotokoll, das die
                Mandantin nachreichen wollte.
              </li>
            </ul>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>

      <UseCase
        icon={Inbox}
        label="Posteingang"
        title="beA, Mail und Scan vorsortiert"
        text="Claude ordnet Eingänge der passenden Akte zu, schlägt Fristen vor und entwirft die Antwort. Eingetragen und verschickt wird erst, wenn Ihre Kanzlei es freigibt."
        reverse
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Sortier den Eingang von heute Morgen vor.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>17 Eingänge gelesen</ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>15 Eingänge sind einer Akte zugeordnet. Bitte prüfen:</p>
            <ul>
              <li>
                <strong>2 mit möglicher Frist:</strong> Ladung in 092/26 und
                Hinweisbeschluss in 118/26.
              </li>
              <li>
                <strong>2 ohne Akte:</strong> vermutlich neue Mandatsanfragen.
              </li>
            </ul>
            <p>Vier Antwortentwürfe liegen zur Freigabe bereit.</p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>

      <UseCase
        icon={FileText}
        label="Schriftsätze"
        title="Der erste Entwurf aus der Aktenlage"
        text="Claude schreibt den Rohentwurf in Ihrem Aufbau und verweist auf die Fundstellen in der Akte. Rechtliche Würdigung, Prüfung und Unterschrift bleiben bei Ihnen."
      >
        <ClaudeDesktopMock mode="Cowork" compact>
          <ClaudeDesktopMock.Banner>{BANNER}</ClaudeDesktopMock.Banner>
          <ClaudeDesktopMock.User>
            Entwirf den Sachverhalt für die Replik in 118/26.
          </ClaudeDesktopMock.User>
          <ClaudeDesktopMock.Tool>
            6 Dateien gelesen · Klage, Erwiderung, Anlagen
          </ClaudeDesktopMock.Tool>
          <ClaudeDesktopMock.Assistant>
            <p>
              Der Entwurf liegt als <strong>Replik 118-26.docx</strong> in der
              Akte, mit Verweis auf die Anlagen K1 bis K7.
            </p>
            <p>
              Zwei Behauptungen der Gegenseite kann ich aus der Akte nicht
              belegen oder widerlegen. Sie sind im Text markiert.
            </p>
          </ClaudeDesktopMock.Assistant>
        </ClaudeDesktopMock>
      </UseCase>
    </UseCaseSection>
  );
}

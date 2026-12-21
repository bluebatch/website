import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { BlogTagId } from "@/lib/blog-tags";
import type { BlogMeta } from "@/lib/meta-custom";
import Link from "next/link";
import Typo from "@/components/ui/typo";
import GeoSummary from "@/components/ui/geo-summary";
import DataTable from "@/components/ui/data-table";
import { FaqContainer } from "@/components/ui/faqs";
import {
  BlogImage,
  Separator,
  BlogLayout,
  BlogHero,
  CodeBlock,
} from "@/components/blog";

export const metaCustom: BlogMeta = {
  slug: "claude-code-agent-teams",
  author: "Max Hänsel",
  date: "2026-12-21",
  image: "/blog/claude-code-agent-teams/konzept.png",
  tags: ["ki", "development", "automatisierung"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Code Agent Teams: Ein Lead verteilt Arbeit an parallele Teammates. Einrichtung, Vergleich mit Subagents, Kosten und Einsatz mit Daten in der EU.";

export const metadata: Metadata = {
  title: "Claude Code Agent Teams: Einrichtung und Praxis | Bluebatch",
  description,
  openGraph: {
    title:
      "Claude Code Agent Teams: mehrere Claude-Sitzungen als Team einsetzen",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-code-agent-teams/konzept.png",
        width: 1200,
        height: 675,
        alt: "Schaubild: Ein Lead verteilt Arbeit über Aufgabenliste und Mailbox an drei Teammates für Sicherheit, Performance und Tests",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-code-agent-teams",
  },
};

const linkClass = "text-primary-600 hover:underline";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className={linkClass}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

const SRC = {
  teams: "https://code.claude.com/docs/en/agent-teams",
  agents: "https://code.claude.com/docs/en/agents",
  costs: "https://code.claude.com/docs/en/costs",
  bedrock: "https://code.claude.com/docs/en/amazon-bedrock",
  enterprise: "https://code.claude.com/docs/en/third-party-integrations",
  changelog: "https://code.claude.com/docs/en/changelog",
  opus: "https://www.anthropic.com/news/claude-opus-4-6",
};

const ENABLE_CONFIG = `{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}`;

const BEDROCK_CONFIG = `{
  "env": {
    "CLAUDE_CODE_USE_BEDROCK": "1",
    "AWS_REGION": "eu-central-1",
    "ANTHROPIC_BEDROCK_REGION_PREFIX": "eu",
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}`;

const SPAWN_PROMPT = `Starte drei Teammates für ein Review des Moduls src/auftraege/.
Kontext: Next.js-Anwendung, Aufträge kommen per API aus dem ERP,
Zahlen in Cent als Integer. Ändere keine Dateien, nur Bericht.

- "sicherheit": prüft Eingaben, Rechte und Umgang mit Kundendaten
- "logik": prüft Berechnungen, Rundung und Sonderfälle bei Rabatten
- "tests": prüft, welche Fälle in tests/auftraege/ fehlen

Jeder liefert eine Liste mit Fundstelle, Risiko (hoch, mittel, gering)
und Vorschlag. Widersprecht euch gegenseitig, wo ihr anderer Meinung seid.
Fasse am Ende alles in einer Tabelle zusammen.`;

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Code Agent Teams: mehrere Claude-Sitzungen als Team einsetzen
        </BlogHero.Headline>

        <GeoSummary>
          Claude Code Agent Teams lassen mehrere Claude-Code-Sitzungen
          gemeinsam an einer Aufgabe arbeiten. Eine Sitzung ist der Lead: Sie
          verteilt Aufgaben über eine gemeinsame Aufgabenliste und fasst die
          Ergebnisse zusammen. Die Teammates arbeiten mit eigenem Kontext und
          schreiben sich direkt Nachrichten. Die Funktion ist experimentell und
          wird über CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 aktiviert.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>11 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-21">21. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-code-agent-teams/konzept.png"
          alt="Schaubild: Der Lead plant und startet Teammates. Über eine Aufgabenliste mit den Zuständen offen, in Arbeit und erledigt sowie eine Mailbox arbeiten drei Teammates für Sicherheit, Performance und Tests parallel, jeder mit eigenem Kontextfenster."
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Mit Claude Code Agent Teams wird aus einer einzelnen
              Claude-Code-Sitzung ein kleines Team: Ein Lead plant, mehrere
              Teammates arbeiten parallel und stimmen sich untereinander ab.
              Das lohnt sich für Reviews, Recherchen und Funktionen, die sich
              sauber aufteilen lassen. Es kostet aber deutlich mehr Tokens als
              eine einzelne Sitzung, so die{" "}
              <Ext href={SRC.teams}>Dokumentation von Anthropic</Ext>.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Seit 5. Februar 2026</strong> in Claude Code, laut
                Dokumentation weiterhin experimentell und standardmäßig aus.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Lead und Teammates:</strong> jeder Teammate ist eine
                eigene Claude-Code-Instanz mit eigenem Kontextfenster.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gut für</strong> Reviews, Recherche, Fehlersuche und
                Arbeit über mehrere Ebenen. Schlecht für Arbeit an derselben
                Datei.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Im Unternehmen</strong> legen Anbieter und Region fest,
                wohin die Anfragen aller Teammates gehen. Berechtigungen und
                verwaltete Einstellungen regeln, was das Team darf.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-sind-agent-teams">
              Was sind Claude Code Agent Teams?
            </Typo.H2>
            <Typo.Paragraph>
              Anthropic hat Agent Teams am 5. Februar 2026 mit{" "}
              <Ext href={SRC.changelog}>Claude Code 2.1.32</Ext> als Research
              Preview eingeführt, am selben Tag wie{" "}
              <Ext href={SRC.opus}>Claude Opus 4.6</Ext>. Die Idee: Statt dass
              eine Sitzung alles nacheinander erledigt, koordiniert eine
              Sitzung mehrere andere. Ein Agent Team besteht laut{" "}
              <Ext href={SRC.teams}>Dokumentation</Ext> aus vier Bausteinen:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Baustein</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Aufgabe</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Lead</DataTable.Cell>
                  <DataTable.Cell>
                    Die Hauptsitzung. Sie startet Teammates, verteilt Arbeit
                    und fasst Ergebnisse zusammen. Sie bleibt für die ganze
                    Sitzung Lead.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Teammates</DataTable.Cell>
                  <DataTable.Cell>
                    Eigenständige Claude-Code-Instanzen, die zugewiesene
                    Aufgaben bearbeiten.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Aufgabenliste</DataTable.Cell>
                  <DataTable.Cell>
                    Gemeinsame Liste mit den Zuständen offen, in Arbeit und
                    erledigt. Aufgaben können von anderen abhängen.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Mailbox</DataTable.Cell>
                  <DataTable.Cell>
                    Nachrichten zwischen den Agenten. Jeder kann jeden über
                    seinen Namen erreichen.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.H3>So funktioniert die Aufgabenliste</Typo.H3>
            <Typo.Paragraph>
              Der Lead legt Aufgaben an. Er kann sie einem Teammate direkt
              zuweisen, oder ein Teammate nimmt sich nach getaner Arbeit die
              nächste freie Aufgabe selbst. Eine Dateisperre verhindert, dass
              zwei Teammates dieselbe Aufgabe gleichzeitig übernehmen. Hängt
              eine Aufgabe von anderen ab, bleibt sie blockiert, bis diese
              erledigt sind, und wird dann automatisch frei.
            </Typo.Paragraph>
            <Typo.H3>Was ein Teammate weiß</Typo.H3>
            <Typo.Paragraph>
              Jeder Teammate lädt beim Start denselben Projektkontext wie eine
              normale Sitzung, also CLAUDE.md, MCP-Server und Skills. Den
              Gesprächsverlauf des Leads bekommt er nicht. Was ein Teammate
              wissen muss, gehört deshalb in den Startauftrag. Regeln, die für
              alle gelten, etwa wer welche Verzeichnisse bearbeitet, stehen
              am besten in der CLAUDE.md des Projekts. Wie Claude Code
              grundsätzlich arbeitet, erklärt unser Beitrag{" "}
              <Link href="/blog/was-ist-claude-code" className={linkClass}>
                Was ist Claude Code?
              </Link>
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="subagents">Agent Teams oder Subagents?</Typo.H2>
            <Typo.Paragraph>
              Beide verteilen Arbeit auf mehrere Agenten, aber auf
              unterschiedliche Weise. Subagents erledigen eine Teilaufgabe und
              liefern ihr Ergebnis an die aufrufende Sitzung zurück. Teammates
              teilen sich eine Aufgabenliste, nehmen sich Arbeit selbst und
              schreiben sich direkt. Die{" "}
              <Ext href={SRC.teams}>Dokumentation</Ext> stellt beides so
              gegenüber:
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-code-agent-teams/vergleich.png"
              alt="Vergleich in zwei Spalten: Subagents liefern ihr Ergebnis an die Hauptsitzung zurück, die alles steuert, gut für fokussierte Teilaufgaben, mit niedrigerem Tokenverbrauch. Agent Teams koordinieren sich über Aufgabenliste und direkte Nachrichten, gut für Reviews, Recherche und Fehlersuche, mit deutlich höherem Tokenverbrauch."
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              Die Faustregel: Subagents, wenn schnelle, fokussierte Helfer
              reichen. Agent Teams, wenn die Beteiligten Erkenntnisse teilen,
              sich gegenseitig hinterfragen und selbst abstimmen sollen. Für
              Aufgaben in fester Reihenfolge, Änderungen an derselben Datei
              oder Arbeit mit vielen Abhängigkeiten sind eine einzelne Sitzung
              oder Subagents effektiver.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Welche Variante passt, hängt am Szenario. Unsere Einordnung:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Aufgabe</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Empfehlung</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Pull Request aus mehreren Blickwinkeln prüfen
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Agent Team: je ein Teammate für Sicherheit, Performance,
                    Tests
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Fehler mit unklarer Ursache suchen
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Agent Team mit konkurrierenden Hypothesen
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Funktion über Frontend, Backend und Tests
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Agent Team, wenn jede Ebene eigene Dateien hat
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Codebasis durchsuchen, Logs auswerten
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Subagent: nur das Ergebnis zählt
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Umbau einer zentralen Datei
                  </DataTable.Cell>
                  <DataTable.Cell>Eine einzelne Sitzung</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Viele Aufgaben über Tage oder Wochen
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Ein Projekt mit Projektkoordinator
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Claude Code kennt neben Subagents und Agent Teams noch weitere
              Wege für parallele Arbeit, etwa Agent View, Dynamic Workflows
              und Projects, wie die{" "}
              <Ext href={SRC.agents}>Übersicht zu parallelen Agenten</Ext>{" "}
              zeigt. Wie der Koordinator in Projects arbeitet, erklärt unser
              Beitrag zu{" "}
              <Link href="/blog/claude-projects" className={linkClass}>
                Claude Projects
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="unternehmen">
              Agent Teams im Unternehmen: Daten, Rechte, Steuerung
            </Typo.H2>
            <Typo.Paragraph>
              Die meisten Anleitungen enden beim Terminal. Für eine IT-Leitung
              fängt die Frage dort erst an: Wohin gehen die Anfragen, wenn
              statt einer Sitzung fünf gleichzeitig arbeiten? Und wer darf
              was? Vier Punkte, die wir vor dem Einsatz klären würden.
            </Typo.Paragraph>
            <Typo.H3>1. Anbieter und Region festlegen</Typo.H3>
            <Typo.Paragraph>
              Jeder Teammate ist eine eigene Claude-Code-Instanz und stellt
              eigene Modellanfragen. Wer Claude Code über{" "}
              <Ext href={SRC.bedrock}>Amazon Bedrock</Ext> betreibt, legt
              Anbieter und Region in den Einstellungen fest. In einer
              EU-Region wie Frankfurt (eu-central-1) nutzt Claude Code
              standardmäßig die eu.-Inferenzprofile, mit
              ANTHROPIC_BEDROCK_REGION_PREFIX lässt sich das ausdrücklich
              vorgeben:
            </Typo.Paragraph>
            <CodeBlock language="json" fileName="settings.json (Beispiel)">
              {BEDROCK_CONFIG}
            </CodeBlock>
            <Typo.Paragraph>
              Teammates laden ihren Kontext aus denselben Einstellungsquellen
              wie der Lead. Weil die Funktion experimentell ist, prüfen Sie den
              Datenfluss trotzdem einmal in einer Testumgebung, bevor echte
              Projekte daran laufen. Wie Claude über Bedrock in Frankfurt
              technisch aufgebaut ist, zeigen wir auf der Seite{" "}
              <Link
                href="/managed-claude/wie-es-funktioniert"
                className={linkClass}
              >
                Wie Managed Claude funktioniert
              </Link>
              .
            </Typo.Paragraph>
            <Typo.H3>2. Zentral steuern statt hoffen</Typo.H3>
            <Typo.Paragraph>
              Über verwaltete Einstellungen (Managed Settings) legt die IT
              fest, ob Agent Teams im Unternehmen aktiv sind. Sie haben
              Vorrang vor allen anderen Einstellungsebenen. Mit allowedProviders
              lässt sich auf verwalteten Rechnern{" "}
              <Ext href={SRC.enterprise}>
                ein Anbieter wie Amazon Bedrock erzwingen
              </Ext>
              . Eine Modell-Allowlist (availableModels) gilt auch für
              Teammates. Ist ein Modell gesperrt, fällt der Teammate bei
              Anbietern mit eigenen Modell-IDs wie Bedrock auf das Modell des
              Leads zurück.
            </Typo.Paragraph>
            <Typo.H3>3. Berechtigungen bewusst setzen</Typo.H3>
            <Typo.Paragraph>
              Ein neuer Teammate startet im Berechtigungsmodus des Leads, auch
              im Modus ohne jede Rückfrage (bypassPermissions). Einen eigenen
              Modus je Teammate können Sie beim Start nicht festlegen.
              Berechtigungsanfragen der Teammates landen beim Lead. Wer von
              vielen Rückfragen genervt ist, sollte häufige Aktionen gezielt in
              den Berechtigungseinstellungen freigeben, statt alle Prüfungen
              abzuschalten.
            </Typo.Paragraph>
            <Typo.H3>4. Daten auf den Entwicklerrechnern</Typo.H3>
            <Typo.Paragraph>
              Nachrichten zwischen den Agenten liegen als JSON-Dateien unter
              ~/.claude/teams/, die Aufgabenlisten unter ~/.claude/tasks/.
              Die Team-Konfiguration wird beim normalen Ende des Leads
              gelöscht, die Aufgabenlisten bleiben liegen. Wie lange, regelt
              die Einstellung cleanupPeriodDays. Wer mit sensiblen Inhalten
              arbeitet, sollte das in seine Regeln für Endgeräte aufnehmen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="einrichten">Agent Teams einrichten</Typo.H2>
            <Typo.H3>Schritt 1: Funktion aktivieren</Typo.H3>
            <Typo.Paragraph>
              Setzen Sie die Umgebungsvariable in der Shell oder im env-Block
              der settings.json:
            </Typo.Paragraph>
            <CodeBlock language="json" fileName="settings.json">
              {ENABLE_CONFIG}
            </CodeBlock>
            <Typo.Paragraph>
              Wichtig: Mit aktivierten Agent Teams startet ein Subagent, dem
              Claude einen Namen gibt, als Teammate. Teams können so auch
              entstehen, wenn Sie keines verlangt haben. Teammates gibt es nur
              in interaktiven Sitzungen, nicht im nicht interaktiven Modus mit
              -p und nicht im Agent SDK.
            </Typo.Paragraph>

            <Typo.H3>Schritt 2: Team mit klarem Auftrag anfordern</Typo.H3>
            <Typo.Paragraph>
              Sie beschreiben Aufgabe und Rollen in natürlicher Sprache. Ein
              guter Startauftrag enthält Pfad, Fokus, Rahmenbedingungen, Namen
              für die Teammates und die gewünschte Ergebnisform. Ein Beispiel
              für ein Review:
            </Typo.Paragraph>
            <CodeBlock language="markdown" fileName="Startauftrag an den Lead">
              {SPAWN_PROMPT}
            </CodeBlock>
            <Typo.Paragraph>
              Claude legt die Aufgabenliste an, startet die Teammates und
              fasst am Ende zusammen. Startet Claude stattdessen Subagents,
              fordern Sie ausdrücklich ein Agent Team an. Feste Namen helfen,
              weil Sie die Teammates später direkt ansprechen können.
            </Typo.Paragraph>

            <Typo.H3>Schritt 3: Anzeige wählen</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>In-Process:</strong> Alle Teammates laufen im
                Hauptterminal. Mit den Pfeiltasten wählen Sie im Agent-Panel
                einen Teammate, mit Enter sehen Sie seine Sitzung und schreiben
                ihm direkt. Ctrl+T blendet die Aufgabenliste ein. Funktioniert
                in jedem Terminal.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Split Panes:</strong> Jeder Teammate bekommt ein
                eigenes Fenster. Dafür brauchen Sie tmux oder iTerm2 mit der
                it2-CLI und aktivierter Python-API. Unter Windows laufen Claude
                Code und tmux in WSL. Gesteuert wird das über die Einstellung
                teammateMode, etwa mit dem Wert auto.
              </Typo.ListItem>
            </Typo.List>

            <Typo.H3>Schritt 4: Modelle und Planung festlegen</Typo.H3>
            <Typo.Paragraph>
              Sie können Anzahl und Modell vorgeben, etwa vier Teammates mit
              Sonnet. Nennen Sie kein Modell, nimmt Claude Code das Modell aus
              einer Subagent-Definition, dann CLAUDE_CODE_SUBAGENT_MODEL und
              zuletzt das Modell des Leads. Bei riskanten Aufgaben starten Sie
              den Lead im Plan-Modus: Teammates planen dann zuerst. Achtung,
              solange Sie den Modus eines Teammates nicht geändert haben,
              genehmigt Claude Code dessen Plan automatisch, ohne dass der Lead
              ihn prüft. Wiederkehrende Rollen wie einen Security-Reviewer
              definieren Sie einmal als Subagent und verwenden sie auch als
              Teammate.
            </Typo.Paragraph>

            <Typo.H3>Schritt 5: Qualität mit Hooks absichern</Typo.H3>
            <Typo.Paragraph>
              Drei Hooks prüfen Arbeit automatisch. TeammateIdle läuft, wenn
              ein Teammate in den Leerlauf gehen will: Endet der Hook mit
              Exit-Code 2, bekommt der Teammate Feedback und arbeitet weiter.
              TaskCreated läuft beim Anlegen, TaskCompleted beim Abschließen
              einer Aufgabe: Hier verhindert Exit-Code 2 das Anlegen bzw. das
              Abschließen und schickt Feedback zurück. So lässt sich etwa
              erzwingen, dass Tests grün sind, bevor eine Aufgabe als erledigt
              gilt.
            </Typo.Paragraph>

            <Typo.H3>Schritt 6: Team beenden und aufräumen</Typo.H3>
            <Typo.Paragraph>
              Bitten Sie den Lead, einen Teammate über seinen Namen
              herunterzufahren. Der Teammate kann zustimmen oder mit Begründung
              ablehnen und beendet zuerst seine laufende Anfrage, das kann
              dauern. Im Agent-Panel stoppt die Taste x einen gewählten
              Teammate. Laufen nach dem Ende des Leads noch Teammates in tmux,
              hängt das Aufräumen davon ab, wo der Lead lief: Lief er in tmux,
              schließen Sie die Panes im eigenen Fenster. Lief er außerhalb von
              tmux, liegen die Panes in einer eigenen tmux-Sitzung namens
              claude-swarm, die sich gezielt beenden lässt.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="praxis">Praxisregeln für gute Teams</Typo.H2>
            <Typo.Paragraph>
              Die <Ext href={SRC.teams}>Best Practices</Ext> von Anthropic
              lassen sich auf fünf Regeln verdichten:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Mit Recherche und Review beginnen.</strong> Aufgaben
                ohne Code zeigen den Nutzen paralleler Arbeit, ohne dass sich
                Teammates beim Schreiben in die Quere kommen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Dateien aufteilen.</strong> Teammates arbeiten nicht
                automatisch in getrennten Git-Worktrees. Zwei Teammates an
                derselben Datei überschreiben sich. Legen Sie im Startauftrag
                fest, wem welche Verzeichnisse gehören. Gemeinsame Dateien
                bearbeiten Sie nacheinander über Abhängigkeiten in der
                Aufgabenliste.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Aufgaben richtig schneiden.</strong> Zu kleine
                Aufgaben kosten mehr Abstimmung, als sie bringen. Zu große
                laufen zu lange ohne Rückmeldung. Gut ist eine Einheit mit
                klarem Ergebnis: eine Funktion, eine Testdatei, ein Review.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Den Lead warten lassen.</strong> Manchmal fängt der
                Lead selbst an zu arbeiten. Dann hilft die Anweisung, auf die
                Teammates zu warten.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Steuern statt laufen lassen.</strong> Schauen Sie
                regelmäßig in die Sitzungen und korrigieren Sie früh. Ein Team,
                das lange unbeaufsichtigt läuft, verschwendet eher Arbeit.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kosten">Teamgröße und Kosten</Typo.H2>
            <Typo.Paragraph>
              Agent Teams verbrauchen deutlich mehr Tokens als eine einzelne
              Sitzung. Laut{" "}
              <Ext href={SRC.costs}>Kosten-Dokumentation</Ext> wächst der
              Verbrauch ungefähr proportional zur Zahl der Teammates und zu
              ihrer Laufzeit. Anthropic empfiehlt:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                mit 3 bis 5 Teammates beginnen, bei 15 unabhängigen Aufgaben
                sind 3 Teammates ein guter Start
              </Typo.ListItem>
              <Typo.ListItem>5 bis 6 Aufgaben je Teammate</Typo.ListItem>
              <Typo.ListItem>Sonnet für Teammates</Typo.ListItem>
              <Typo.ListItem>
                kurze, fokussierte Startaufträge, weil alles im Auftrag den
                Kontext von Anfang an füllt
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Drei fokussierte Teammates sind laut Dokumentation oft besser als
              fünf verstreute. Pauschale Faktoren wie &bdquo;viermal so
              teuer&ldquo;, die man im Netz liest, haben wir in keiner
              Primärquelle gefunden. Messen Sie den Verbrauch an einer echten
              Aufgabe. Über Bedrock zahlen Sie pro Token, ohne Lizenz pro Kopf.
              Was Claude Code insgesamt kostet, schlüsselt unser Beitrag zu{" "}
              <Link href="/blog/claude-code-kosten" className={linkClass}>
                Claude Code Kosten
              </Link>{" "}
              auf. Was Claude über das Private Claude AI Gateway von Bluebatch
              kostet, steht auf unserer{" "}
              <Link href="/managed-claude/preise" className={linkClass}>
                Preisseite für Claude im Unternehmen
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="probleme">Typische Probleme und was hilft</Typo.H2>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Symptom</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Abhilfe</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Teammates erscheinen nicht</DataTable.Cell>
                  <DataTable.Cell>
                    Agent-Panel unter der Eingabe prüfen. Aufgabe groß genug
                    wählen. Für Split Panes muss tmux im PATH liegen.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Claude startet Teammates statt Subagents
                  </DataTable.Cell>
                  <DataTable.Cell>
                    CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS auf 0 setzen. Managed
                    Settings können das übersteuern.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Zu viele Rückfragen</DataTable.Cell>
                  <DataTable.Cell>
                    Häufige Aktionen vor dem Start in den
                    Berechtigungseinstellungen freigeben.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Teammate oder Lead hört zu früh auf
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Teammate direkt ansprechen oder einen Ersatz starten. Den
                    Lead anweisen weiterzumachen.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Aufgabe hängt</DataTable.Cell>
                  <DataTable.Cell>
                    Prüfen, ob die Arbeit erledigt ist, und den Status von
                    Hand setzen oder den Lead nachhaken lassen.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="grenzen">Grenzen der aktuellen Version</Typo.H2>
            <Typo.Paragraph>
              Agent Teams sind experimentell. Die{" "}
              <Ext href={SRC.teams}>Dokumentation</Ext> nennt unter anderem:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Nach Beenden und Fortsetzen der Sitzung sind
                In-Process-Teammates gestoppt.
              </Typo.ListItem>
              <Typo.ListItem>
                Eine Sitzung hat genau ein Team, Teams lassen sich nicht über
                Sitzungen teilen.
              </Typo.ListItem>
              <Typo.ListItem>
                Keine verschachtelten Teams: Nur der Lead startet Teammates.
              </Typo.ListItem>
              <Typo.ListItem>
                Der Lead bleibt fest, die Führung lässt sich nicht übertragen.
              </Typo.ListItem>
              <Typo.ListItem>
                Berechtigungsmodus je Teammate lässt sich beim Start nicht
                festlegen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Für wiederholbare Abläufe im Betrieb, etwa einen Agenten, der
              täglich Belege prüft, sind Agent Teams deshalb nicht gedacht.
              Dafür eignen sich fest definierte Agenten besser. Beispiele
              dafür sammeln wir bei unseren{" "}
              <Link href="/managed-claude/use-cases" className={linkClass}>
                Claude Agenten für Unternehmen
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Was sind Claude Code Agent Teams?",
                  answer:
                    "Mehrere Claude-Code-Sitzungen, die als Team arbeiten: ein Lead, mehrere Teammates mit eigenem Kontextfenster, eine gemeinsame Aufgabenliste und direkte Nachrichten. Die Funktion gibt es seit Februar 2026, sie ist experimentell und standardmäßig aus.",
                },
                {
                  question: "Wie richte ich Agent Teams in Claude Code ein?",
                  answer:
                    "Setzen Sie CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS=1 in der Shell oder im env-Block der settings.json. Danach beschreiben Sie in einer interaktiven Sitzung Aufgabe und Rollen, und Claude startet die Teammates.",
                },
                {
                  question:
                    "Was ist der Unterschied zwischen Agent Teams und Subagents?",
                  answer:
                    "Subagents liefern ein Ergebnis an die aufrufende Sitzung zurück, die alles steuert. Teammates sind unabhängig, teilen eine Aufgabenliste und schreiben sich direkt. Teams kosten deutlich mehr Tokens.",
                },
                {
                  question: "Brauche ich tmux für Agent Teams, auch unter Windows?",
                  answer:
                    "Nein. Der Standardmodus läuft im Hauptterminal, auch unter Windows. tmux oder iTerm2 sind nur für getrennte Fenster je Teammate nötig, unter Windows mit Claude Code und tmux in WSL.",
                },
                {
                  question: "Wie viele Teammates sind sinnvoll?",
                  answer:
                    "Anthropic empfiehlt für die meisten Aufgaben 3 bis 5 Teammates mit je 5 bis 6 Aufgaben. Der Tokenverbrauch wächst ungefähr proportional zur Teamgröße.",
                },
                {
                  question:
                    "Laufen Agent Teams mit Claude über Amazon Bedrock?",
                  answer:
                    "Claude Code unterstützt Amazon Bedrock als Anbieter, auch in EU-Regionen wie Frankfurt. Teammates laden ihren Kontext aus denselben Einstellungsquellen wie der Lead. Testen Sie die experimentelle Funktion vor dem Einsatz in Ihrer eigenen Umgebung.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Code Agent Teams
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Claude Code mit Agent Teams in Ihrem Entwicklerteam
              einsetzen, mit Verarbeitung in der EU und klaren Regeln für
              Berechtigungen? Wir klären mit Ihnen, wie Anbieter, Region und
              verwaltete Einstellungen für Ihr Team aussehen sollten.{" "}
              <Link href="/contact" className={linkClass}>
                Gespräch vereinbaren
              </Link>
              .
            </Typo.Paragraph>
          </div>
        </BlogLayout.Content>

        <BlogLayout.Navigation>
          <BlogLayout.NavigationItem idLink="kurzfassung">
            Kurzfassung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="was-sind-agent-teams">
            Was sind Agent Teams?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="subagents">
            Agent Teams oder Subagents?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="unternehmen">
            Im Unternehmen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="einrichten">
            Einrichten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="praxis">
            Praxisregeln
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kosten">
            Teamgröße und Kosten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="probleme">
            Typische Probleme
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="grenzen">
            Grenzen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="faq">FAQ</BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="naechster-schritt">
            Nächster Schritt
          </BlogLayout.NavigationItem>
        </BlogLayout.Navigation>
      </BlogLayout>
    </>
  );
}

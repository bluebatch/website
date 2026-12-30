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
} from "@/components/blog";

export const metaCustom: BlogMeta = {
  slug: "claude-managed-agents-aws",
  author: "Max Hänsel",
  date: "2026-12-03",
  image: "/blog/claude-managed-agents-aws/ankuendigung.png",
  tags: ["ki", "development", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Managed Agents gibt es jetzt auf Amazon Bedrock, auch in Frankfurt. Dazu Claude on-premises in AWS AI Factories. Was das ist, was es kostet und was fehlt.";

export const metadata: Metadata = {
  title: "Claude Managed Agents auf AWS: Bedrock und On-Premises | Bluebatch",
  description,
  openGraph: {
    title:
      "Claude Managed Agents auf AWS: Bedrock-Preview in Frankfurt und Claude on-premises",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-managed-agents-aws/ankuendigung.png",
        width: 1200,
        height: 675,
        alt: "Übersicht der zwei Ankündigungen von AWS und Anthropic: Claude Managed Agents for Amazon Bedrock und Claude on-premises in AWS AI Factories",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-managed-agents-aws",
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
  amazon:
    "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents",
  anthropicOnPrem:
    "https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories",
  anthropicBedrock:
    "https://claude.com/resources/articles/claude-managed-agents-for-amazon-bedrock",
  anthropicLaunch: "https://claude.com/blog/claude-managed-agents",
  awsDocs:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock.html",
  awsLimits:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-limitations.html",
  aiFactoriesFaq:
    "https://aws.amazon.com/about-aws/global-infrastructure/ai-factories/faqs/",
};

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Managed Agents auf AWS: Bedrock-Preview in Frankfurt und
          Claude on-premises
        </BlogHero.Headline>

        <GeoSummary>
          Claude Managed Agents gibt es seit dem 2. Dezember 2026 auch als
          AWS-Dienst. Die Preview auf Amazon Bedrock läuft in 14 Regionen,
          darunter Frankfurt, und kostet vorerst nur Tokens und AWS-Ressourcen.
          Gleichzeitig bringt AWS Claude on-premises ins eigene Rechenzentrum,
          über AI Factories. Für den Mittelstand zählt vor allem die
          Bedrock-Variante.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>10 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-03">3. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-managed-agents-aws/ankuendigung.png"
          alt="Übersicht der zwei Ankündigungen von AWS und Anthropic: Claude Managed Agents for Amazon Bedrock als Preview in 14 Regionen inklusive Frankfurt, und Claude on-premises in AWS AI Factories für Großkunden"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Auf der re:Invent in Las Vegas haben{" "}
              <Ext href={SRC.amazon}>AWS und Anthropic zwei Dinge angekündigt</Ext>
              . Erstens gibt es Claude Managed Agents jetzt als Dienst, den AWS
              betreibt: Claude Managed Agents for Amazon Bedrock. Zweitens
              läuft Claude erstmals on-premises, also im Rechenzentrum des
              Kunden, über die sogenannten AWS AI Factories.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Managed Agents auf Bedrock</strong> ist eine Preview in
                14 AWS-Regionen, vier davon in Europa, darunter Frankfurt. Den
                Agent-Loop betreibt AWS, Werkzeuge und Daten bleiben im eigenen
                AWS-Konto. In der Preview gibt es keine Zusatzgebühr.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Claude on-premises</strong> richtet sich an Banken,
                Behörden und Konzerne mit strengen Vorgaben zum Datenstandort.
                AWS baut die Hardware ins Rechenzentrum des Kunden, der Aufbau
                dauert drei bis sechs Monate, der Preis wird individuell
                verhandelt.
              </Typo.ListItem>
              <Typo.ListItem>
                Für die meisten Mittelständler ist die Bedrock-Variante die
                spannende Nachricht. On-premises ist eine Option für sehr
                wenige.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-angekuendigt-wurde">
              Was am 2. Dezember angekündigt wurde
            </Typo.H2>
            <BlogImage
              src="/blog/claude-managed-agents-aws/ankuendigung.png"
              alt="Zwei Karten nebeneinander. Links Claude Managed Agents for Amazon Bedrock, Preview: Agent-Loop von Anthropic, betrieben von AWS, 14 Regionen darunter Frankfurt, Tools im eigenen AWS-Konto, in der Preview keine Zusatzgebühr. Rechts Claude on-premises in AWS AI Factories für Großkunden: Inference im eigenen Rechenzentrum, AWS baut und betreibt die Hardware, Freigabe nur in genehmigten Ländern, Preis individuell, 3 bis 6 Monate Aufbau."
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              Amazon nennt es selbst eine Premiere: &bdquo;For the first time,
              Claude models are available on-premises in AWS AI Factories,
              through Amazon Bedrock.&ldquo; Bisher lief Claude nur in der
              Cloud. Jetzt
              kann die Inference, also das Rechnen auf Prompts und Antworten,
              auch im Rechenzentrum des Kunden stattfinden.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Die zweite Ankündigung ist weniger spektakulär, aber für mehr
              Unternehmen relevant. Claude Managed Agents, bisher nur direkt
              bei Anthropic zu haben, gibt es jetzt als AWS-Dienst. Abrechnung,
              Zugriffsrechte und Datenhaltung laufen dann über das eigene
              AWS-Konto, nicht über einen Vertrag mit Anthropic.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Anthropic hat beides in eigenen Beiträgen bestätigt, zu{" "}
              <Ext href={SRC.anthropicBedrock}>
                Managed Agents auf Bedrock
              </Ext>{" "}
              und zu{" "}
              <Ext href={SRC.anthropicOnPrem}>
                Claude in AWS AI Factories
              </Ext>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-sind-managed-agents">
              Was sind Claude Managed Agents?
            </Typo.H2>
            <Typo.Paragraph>
              Ein KI-Agent ist mehr als ein Chat. Er bekommt eine Aufgabe,
              plant die Schritte, führt Code aus, liest und schreibt Dateien,
              ruft Werkzeuge auf und arbeitet so lange, bis das Ergebnis steht.
              Das kann Minuten oder Stunden dauern. Wie man solche Agenten
              grundsätzlich baut, haben wir in{" "}
              <Link href="/blog/wie-baut-man-ki-agents" className={linkClass}>
                Wie baut man KI-Agents?
              </Link>{" "}
              beschrieben.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Wer einen Agenten selbst baut, muss drei Dinge betreiben: die
              Schleife, die Claude immer wieder aufruft (den Agent-Loop), eine
              abgeschottete Umgebung, in der Code und Werkzeuge laufen (die
              Sandbox), und einen Speicher für Verlauf und Zwischenstände.{" "}
              <Ext href={SRC.anthropicLaunch}>
                Anthropic hat im April 2026 Claude Managed Agents gestartet
              </Ext>
              , um genau das abzunehmen. Man legt einmal einen Agenten an
              (Modell, Anweisungen, Werkzeuge), startet dafür Sessions und
              bekommt die Schritte als Ereignisse zurück.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Bei Anthropic direkt kostet das die normalen Token-Preise plus
              0,08 US-Dollar je aktiver Session-Stunde. Die Daten liegen dort
              bei Anthropic. Genau das ist für viele europäische Unternehmen
              der Haken, und genau hier setzt die Bedrock-Variante an.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="managed-agents-bedrock">
              Claude Managed Agents for Amazon Bedrock
            </Typo.H2>
            <Typo.Paragraph>
              Auf Bedrock betreibt AWS den Agent-Loop, ruft Claude auf und
              speichert Sessions und Memory. Die Werkzeuge laufen nicht bei
              AWS, sondern im eigenen AWS-Konto des Kunden: in einer Sandbox
              auf der AgentCore Runtime mit einem Container je Session, oder
              auf einem eigenen Rechner. So steht es in der{" "}
              <Ext href={SRC.awsDocs}>AWS-Dokumentation</Ext>.
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-managed-agents-aws/wo-was-laeuft.png"
              alt="Diagramm: Ihre Anwendung schickt Aufgaben an Amazon Bedrock. Dort laufen der Agent-Loop, das Claude-Modell mit EU-Profil und die Speicherung von Sessions und Memory. Werkzeuge laufen im eigenen AWS-Konto: Sandbox auf AgentCore mit einem Container je Session, AgentCore Gateway für MCP-Werkzeuge wie ERP oder DMS, S3 und Secrets Manager für Dateien und Zugangsdaten. Zugriff über IAM-Rollen."
              width={1200}
              height={675}
            />

            <Typo.H3>Die wichtigsten Punkte</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Regionen:</strong> 14, davon vier in Europa: Frankfurt
                (eu-central-1), Irland, London und Stockholm.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Datenstandort:</strong> Die Geografie des Modells wählt
                man über das Präfix der Modell-ID. Mit{" "}
                <code>eu.anthropic.claude-sonnet-5-5</code> bleibt die
                Verarbeitung in der EU, wie bei den{" "}
                <Link
                  href="/managed-claude/wie-es-funktioniert"
                  className={linkClass}
                >
                  EU-Inference-Profilen von Claude auf Bedrock
                </Link>
                . Für Claude Fable verlangt AWS den Aufbewahrungsmodus{" "}
                <code>aws_review</code>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Anmeldung:</strong> Kein Anthropic-API-Key. Anfragen
                werden mit IAM-Rollen signiert, die Rechte steuert man wie
                jeden anderen AWS-Dienst.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gleiche API:</strong> Die Schnittstelle entspricht der
                von Anthropic. Wer schon mit der{" "}
                <Link href="/blog/claude-api" className={linkClass}>
                  Claude API
                </Link>{" "}
                und den Anthropic-SDKs arbeitet, wechselt im Wesentlichen den
                Endpunkt und die Anmeldung.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Werkzeuge:</strong> MCP-Server bindet man über das
                AgentCore Gateway an, etwa für ERP, DMS oder CRM. Zugangsdaten
                liegen im AWS Secrets Manager, Dateien in S3.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Speicherung:</strong> Verlauf, Ereignisse und Memory
                bleiben in Bedrock, bis man sie löscht. Verschlüsselung mit
                eigenem KMS-Schlüssel ist möglich.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Amazon formuliert es so: &bdquo;Customer data is not shared with
              Anthropic, AWS operators can&apos;t access session data.&ldquo;
              Die Daten gehen also nicht an Anthropic, sondern bleiben bei AWS
              und im eigenen Konto.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-fehlt">Was in der Preview fehlt</Typo.H2>
            <Typo.Paragraph>
              Die Bedrock-Variante ist nicht deckungsgleich mit dem Angebot von
              Anthropic. Laut{" "}
              <Ext href={SRC.awsLimits}>
                AWS-Liste der Einschränkungen
              </Ext>{" "}
              fehlen in der Preview unter anderem:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Websuche und Web-Fetch als eingebaute Werkzeuge (Ersatz:
                Websuche über das AgentCore Gateway)
              </Typo.ListItem>
              <Typo.ListItem>
                Vaults für Zugangsdaten, Files API und die Skills API von
                Anthropic (Ersatz: Secrets Manager, S3, Skills als Ordner in
                der Sandbox)
              </Typo.ListItem>
              <Typo.ListItem>
                Geplante Ausführungen (Ersatz: EventBridge Scheduler),
                Webhooks und Outcomes
              </Typo.ListItem>
              <Typo.ListItem>
                Session-Budgets als harte Kostengrenze (Ersatz: Tokens selbst
                zählen, AWS Budgets für Warnungen)
              </Typo.ListItem>
              <Typo.ListItem>
                Die neueren Multi-Agent-Typen. Es gibt nur den Koordinator, der
                Unteragenten aufruft.
              </Typo.ListItem>
              <Typo.ListItem>
                Trennung nach Nutzern innerhalb eines Projekts. Wer Rechte auf
                das Projekt hat, sieht alle Agenten, Sessions und Memories.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Zwei Punkte sind für den Datenschutz wichtig. Die Preview ist
              ein &bdquo;Beta Service&ldquo; nach den AWS Service Terms. Und
              Audit-Rechte für Kunden gelten laut AWS erst ab der allgemeinen
              Verfügbarkeit, nicht in der Preview. Für einen Pilot mit
              Testdaten ist das kein Problem. Mit personenbezogenen Daten in
              produktiven Prozessen würden wir bis zur allgemeinen
              Verfügbarkeit warten oder den Datenschutzbeauftragten früh
              einbinden. Worauf es bei Claude und der DSGVO generell ankommt,
              steht auf unserer Seite zu{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude und Datenschutz
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kosten">Was es kostet</Typo.H2>
            <Typo.Paragraph>
              Während der Preview berechnet AWS für Managed Agents selbst
              nichts extra. Bezahlt werden:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                die Tokens von Claude zu den normalen Bedrock-Preisen,
              </Typo.ListItem>
              <Typo.ListItem>
                die AgentCore Runtime für die Zeit, in der Sessions laufen,
              </Typo.ListItem>
              <Typo.ListItem>
                S3 für Dateien, ECR für das Image der Sandbox und CloudWatch
                für Logs, die auch ohne laufende Session kosten,
              </Typo.ListItem>
              <Typo.ListItem>
                zusätzliche Tokens, wenn Claude im automatischen
                Freigabemodus jeden Werkzeugaufruf prüft.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              AWS schreibt ausdrücklich, dass sich die Preise zur allgemeinen
              Verfügbarkeit ändern können. Zum Vergleich: Bei Anthropic direkt
              kommen 0,08 US-Dollar je aktiver Session-Stunde zu den Tokens
              dazu. Wie sich Token-Kosten auf Bedrock zusammensetzen und wie
              man sie im Griff behält, zeigt unser Beitrag zu{" "}
              <Link href="/blog/aws-bedrock-kosten" className={linkClass}>
                AWS Bedrock Kosten
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="claude-on-premise">
              Claude on-premises in AWS AI Factories
            </Typo.H2>
            <Typo.Paragraph>
              AWS AI Factories gibt es seit der re:Invent 2025. AWS baut dabei
              eine abgeschlossene KI-Infrastruktur in das Rechenzentrum des
              Kunden: Trainium-Chips und NVIDIA-GPUs, Netzwerk, Speicher.
              &bdquo;Customers provide the physical space and power, while AWS
              manages the infrastructure&ldquo;, schreibt Amazon. Die Rechenleistung
              gehört dem Kunden allein oder einer Gruppe, die er bestimmt, etwa
              Behörden in einem nationalen KI-Programm.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Neu ist, dass darauf jetzt Claude läuft, über Amazon Bedrock.
              Prompts und Antworten werden im eigenen Rechenzentrum
              verarbeitet, innerhalb des eigenen Sicherheitsbereichs. Laut
              Amazon lassen sich auch Claude Code, Claude Cowork und der Chat
              so einstellen, dass sie diesen Bedrock-Zugang nutzen. Mit Nitro
              v7 verspricht AWS &bdquo;Zero Operator Access&ldquo;: Auch
              AWS-Personal kommt nicht an die Daten auf den Chips.
            </Typo.Paragraph>

            <Typo.H3>Für wen das gedacht ist</Typo.H3>
            <Typo.Paragraph>
              Als erste Interessenten nennt Amazon die türkische Akbank, das
              brasilianische Legal-Tech Forlex und den Energiekonzern
              Petrobras. Alle drei haben strenge Vorgaben, wo Systeme und
              Daten stehen müssen. Die Rahmenbedingungen aus den{" "}
              <Ext href={SRC.aiFactoriesFaq}>FAQ von AWS</Ext> und dem Beitrag
              von Anthropic:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Aufbau in drei bis sechs Monaten, nachdem das Rechenzentrum
                übergeben ist. Colocation ist möglich.
              </Typo.ListItem>
              <Typo.ListItem>
                Preise werden nach einer gemeinsamen Bewertung individuell
                festgelegt, für Claude von Anthropic oder dem AWS-Team.
              </Typo.ListItem>
              <Typo.ListItem>
                Verfügbar &bdquo;in approved geographies&ldquo;. Welche Länder
                das sind, steht nirgends. Deutschland und die EU werden weder
                von Amazon noch von Anthropic erwähnt.
              </Typo.ListItem>
              <Typo.ListItem>
                Opus, Sonnet und Haiku sind dabei, Claude Fable nicht überall.
                Staatsangehörigkeit und Sicherheitsfreigabe des
                Betriebspersonals werden mit AWS vereinbart.
              </Typo.ListItem>
              <Typo.ListItem>
                Zugang über das Account-Team von Anthropic oder AWS, nicht per
                Klick in der Konsole.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Kurz: Das ist ein Angebot für Banken, Behörden, Rüstung,
              kritische Infrastruktur und Konzerne mit eigenem Rechenzentrum.
              Wer bei &bdquo;Claude on premise&ldquo; an einen Server im
              Keller denkt, auf dem Claude lokal läuft, liegt falsch. Die
              Modellgewichte bekommt man auch hier nicht, AWS betreibt alles.
              Eine Lösung zum Selbsthosten ist es nicht.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="vergleich">
              Vier Wege zu Claude-Agenten im Vergleich
            </Typo.H2>
            <Typo.Paragraph>
              Anthropic listet inzwischen mehrere Wege, Managed Agents zu
              betreiben. Für Unternehmen in Deutschland sind diese vier
              relevant:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Merkmal</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Anthropic direkt</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Amazon Bedrock</DataTable.HeaderCell>
                  <DataTable.HeaderCell>AWS AI Factories</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Selbst gebaut</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Wer betreibt den Agent-Loop</DataTable.Cell>
                  <DataTable.Cell>Anthropic</DataTable.Cell>
                  <DataTable.Cell>AWS</DataTable.Cell>
                  <DataTable.Cell>AWS, im Rechenzentrum des Kunden</DataTable.Cell>
                  <DataTable.Cell>Sie selbst</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Wo Werkzeuge laufen</DataTable.Cell>
                  <DataTable.Cell>Sandbox bei Anthropic</DataTable.Cell>
                  <DataTable.Cell>Eigenes AWS-Konto oder eigener Rechner</DataTable.Cell>
                  <DataTable.Cell>Eigene Infrastruktur</DataTable.Cell>
                  <DataTable.Cell>Wo Sie wollen</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Verarbeitung in der EU</DataTable.Cell>
                  <DataTable.Cell>Nicht garantiert</DataTable.Cell>
                  <DataTable.Cell>Ja, mit eu.-Profil und EU-Region</DataTable.Cell>
                  <DataTable.Cell>Im eigenen Rechenzentrum</DataTable.Cell>
                  <DataTable.Cell>Ja, z. B. über Bedrock Frankfurt</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Status</DataTable.Cell>
                  <DataTable.Cell>Public Beta seit April 2026</DataTable.Cell>
                  <DataTable.Cell>Preview seit Dezember 2026</DataTable.Cell>
                  <DataTable.Cell>Verfügbar in genehmigten Ländern</DataTable.Cell>
                  <DataTable.Cell>Sofort möglich</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Kosten</DataTable.Cell>
                  <DataTable.Cell>Tokens plus 0,08 $ je Session-Stunde</DataTable.Cell>
                  <DataTable.Cell>Tokens plus AWS-Ressourcen</DataTable.Cell>
                  <DataTable.Cell>Individuell verhandelt</DataTable.Cell>
                  <DataTable.Cell>Tokens plus Entwicklung und Betrieb</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Passt für</DataTable.Cell>
                  <DataTable.Cell>Schnelle Prototypen ohne sensible Daten</DataTable.Cell>
                  <DataTable.Cell>Unternehmen mit AWS-Konto und EU-Anforderung</DataTable.Cell>
                  <DataTable.Cell>Banken, Behörden, KRITIS, Konzerne</DataTable.Cell>
                  <DataTable.Cell>Volle Kontrolle, eigenes Entwicklerteam</DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Zwei weitere Varianten nennt Anthropic noch: die Claude Platform
              on AWS, die Anthropic selbst betreibt und nur über AWS abrechnet,
              und eine selbst gehostete Sandbox, die noch in einer privaten
              Beta ist. Wer Claude auf Bedrock grundsätzlich noch nicht kennt,
              findet die Grundlagen in unserem Beitrag zu{" "}
              <Link href="/blog/amazon-bedrock" className={linkClass}>
                Amazon Bedrock
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="mittelstand">Was das für den Mittelstand heißt</Typo.H2>
            <Typo.Paragraph>
              Die Schlagzeile ist &bdquo;Claude on-premises&ldquo;. Für ein
              Unternehmen mit 50 oder 500 Mitarbeitern ist die wichtigere
              Nachricht aber die Bedrock-Variante. Drei Gründe:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Agenten mit EU-Datenhaltung ohne eigenen Agent-Loop.</strong>{" "}
                Bisher hieß Managed Agents: Daten bei Anthropic. Jetzt geht das
                in Frankfurt, im eigenen AWS-Konto, mit AWS als
                Vertragspartner.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Die Werkzeuge bleiben im Haus.</strong> Der Agent greift
                über das AgentCore Gateway auf ERP, DMS oder Dateiablage zu,
                die Zugangsdaten liegen im eigenen Secrets Manager.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Kein Wechsel der Technik.</strong> Was jemand mit der
                Anthropic-API gebaut hat, läuft mit wenig Änderung auf Bedrock.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Ehrlich gesagt ist es aber noch ein Werkzeug für Entwickler. Wer
              keine AWS-Kenntnisse im Haus hat, muss Rollen, Runtime, Gateway,
              Logs und Kostenwarnungen erst aufsetzen. Und die Preview hat die
              genannten Lücken, vor allem bei Audit-Rechten und der Trennung
              nach Nutzern.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Unser Rat: Jetzt einen Pilot mit einem klar umrissenen Ablauf und
              Testdaten starten, etwa das Auslesen von Eingangsrechnungen oder
              die Vorbereitung von Angeboten. Beispiele, welche Aufgaben sich
              für Agenten eignen, sammeln wir unter{" "}
              <Link href="/managed-claude/use-cases" className={linkClass}>
                Claude Agent: Use Cases für Unternehmen
              </Link>
              . Mit der allgemeinen Verfügbarkeit kann der Pilot dann in den
              Betrieb gehen.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Wer Claude im Team einfach nutzen will, also Chat, Cowork und
              Claude Code mit Daten in der EU, braucht dafür keine Agenten-API.
              Das läuft heute schon über Bedrock in Frankfurt, wie wir in{" "}
              <Link
                href="/blog/claude-cowork-bedrock-dsgvo"
                className={linkClass}
              >
                Claude Cowork über Bedrock DSGVO-konform betreiben
              </Link>{" "}
              zeigen.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Fertig eingerichtete Agenten ohne eigene Entwicklung gibt es als{" "}
              <Link href="/managed-claude/integrationen/agenten" className={linkClass}>
                Managed Agenten im AI Gateway
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Was sind Claude Managed Agents?",
                  answer:
                    "Ein Dienst, der den Agent-Loop für Claude betreibt: Man legt einen Agenten mit Modell, Anweisungen und Werkzeugen an, startet Sessions und bekommt die Arbeitsschritte als Ereignisse zurück. Anthropic bietet ihn seit April 2026 an, seit Dezember 2026 gibt es ihn auch auf Amazon Bedrock.",
                },
                {
                  question: "Gibt es Claude Managed Agents in Frankfurt?",
                  answer:
                    "Ja. Claude Managed Agents for Amazon Bedrock ist als Preview in 14 Regionen verfügbar, darunter Frankfurt (eu-central-1), Irland, London und Stockholm. Mit einem eu.-Modellprofil bleibt die Verarbeitung in der EU.",
                },
                {
                  question: "Was kostet Claude Managed Agents auf Bedrock?",
                  answer:
                    "In der Preview gibt es keine Zusatzgebühr. Bezahlt werden die Claude-Tokens zu Bedrock-Preisen und die genutzten AWS-Ressourcen wie AgentCore Runtime, S3 und CloudWatch. AWS weist darauf hin, dass sich das zur allgemeinen Verfügbarkeit ändern kann.",
                },
                {
                  question: "Kann man Claude on premise betreiben?",
                  answer:
                    "Seit dem 2. Dezember 2026 ja, aber nur über AWS AI Factories. AWS baut und betreibt dafür eigene Hardware im Rechenzentrum des Kunden. Der Aufbau dauert drei bis sechs Monate, der Preis wird individuell verhandelt, und das Angebot gilt nur in genehmigten Ländern. Deutschland wird bisher nicht genannt.",
                },
                {
                  question: "Kann man Claude selbst hosten oder lokal installieren?",
                  answer:
                    "Nein. Anthropic gibt die Modellgewichte nicht heraus. Auch bei AI Factories betreibt AWS die Infrastruktur. Wer Claude mit Daten in der EU nutzen will, geht in der Regel über Amazon Bedrock mit EU-Inference-Profil.",
                },
                {
                  question: "Sieht Anthropic die Daten bei Managed Agents auf Bedrock?",
                  answer:
                    "Laut Amazon nicht: Kundendaten werden nicht mit Anthropic geteilt, und AWS-Mitarbeiter haben keinen Zugriff auf Session-Daten. Verlauf und Memory liegen in Bedrock, bis man sie löscht. Werkzeuge und Dateien bleiben im eigenen AWS-Konto.",
                },
                {
                  question: "Ist die Preview für produktive Daten geeignet?",
                  answer:
                    "Mit Vorsicht. Die Preview ist ein Beta Service nach den AWS Service Terms, Audit-Rechte für Kunden gelten erst ab der allgemeinen Verfügbarkeit, und es gibt keine Trennung nach Nutzern innerhalb eines Projekts. Für Pilotprojekte mit Testdaten passt sie gut.",
                },
                {
                  question: "Was ist der Unterschied zu Amazon Bedrock AgentCore?",
                  answer:
                    "AgentCore ist der Baukasten von AWS für Agenten, mit Runtime, Gateway und weiteren Bausteinen. Claude Managed Agents auf Bedrock nutzt AgentCore: Die Sandbox läuft auf der AgentCore Runtime, MCP-Werkzeuge kommen über das AgentCore Gateway. Den Agent-Loop liefert Anthropic, betrieben von AWS.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Managed Agents auf AWS
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Claude-Agenten mit Daten in Deutschland testen, aber
              kein eigenes AWS-Projekt aufsetzen? Wir betreiben Claude über
              Amazon Bedrock in Frankfurt und helfen bei der Auswahl des
              richtigen Ablaufs, beim Anbinden Ihrer Systeme und beim
              Datenschutz. Wie die Einführung abläuft, steht unter{" "}
              <Link href="/managed-claude/onboarding" className={linkClass}>
                KI-Einführung in einer Woche
              </Link>
              . Oder{" "}
              <Link href="/contact" className={linkClass}>
                sprechen Sie uns direkt an
              </Link>
              , wir klären in einem kurzen Gespräch, ob sich ein Agent für
              Ihren Fall lohnt.
            </Typo.Paragraph>
          </div>
        </BlogLayout.Content>

        <BlogLayout.Navigation>
          <BlogLayout.NavigationItem idLink="kurzfassung">
            Kurzfassung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="was-angekuendigt-wurde">
            Was angekündigt wurde
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="was-sind-managed-agents">
            Was sind Managed Agents?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="managed-agents-bedrock">
            Managed Agents auf Bedrock
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="was-fehlt">
            Was in der Preview fehlt
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kosten">Kosten</BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="claude-on-premise">
            Claude on-premises
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="vergleich">
            Vier Wege im Vergleich
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="mittelstand">
            Was das für den Mittelstand heißt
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

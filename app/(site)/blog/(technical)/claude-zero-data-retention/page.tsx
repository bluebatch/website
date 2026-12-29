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
  slug: "claude-zero-data-retention",
  author: "Max Hänsel",
  date: "2026-12-23",
  image: "/blog/claude-zero-data-retention/konzept.png",
  tags: ["ki", "security", "steuerberater"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Zero Data Retention: welcher Zugang und welches Modell Prompts nicht speichert, wie Sie es auf AWS Bedrock einstellen und was für Kanzleien zählt.";

export const metadata: Metadata = {
  title: "Claude Zero Data Retention: Was gilt wann? | Bluebatch",
  description,
  openGraph: {
    title: "Claude Zero Data Retention: Wann Claude wirklich nichts speichert",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-zero-data-retention/konzept.png",
        width: 1200,
        height: 675,
        alt: "Übersicht: Null-Speicherung gibt es in den Claude-Apps nicht, bei der Claude API nur mit Freigabe, auf Amazon Bedrock je nach Modell",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-zero-data-retention",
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

const AWS_DOCS = "https://docs.aws.amazon.com/bedrock/latest/userguide";
const CLAUDE_DOCS = "https://platform.claude.com/docs/en/manage-claude";

const SRC = {
  retention: `${CLAUDE_DOCS}/api-and-data-retention`,
  efsAnthropic: `${CLAUDE_DOCS}/enterprise-frontier-safeguards/overview`,
  zdrScope:
    "https://privacy.claude.com/en/articles/8956058-i-have-a-zero-data-retention-agreement-with-anthropic-what-products-does-it-apply-to",
  consumer:
    "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data",
  commercial:
    "https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data",
  covered:
    "https://support.claude.com/en/articles/15425996-data-retention-practices-for-covered-models",
  opusChangelog:
    "https://claude.com/de/changelog/claude-opus-5-6-data-retention",
  codeZdr: "https://code.claude.com/docs/en/zero-data-retention",
  codeData: "https://code.claude.com/docs/en/data-usage",
  awsRetention: `${AWS_DOCS}/data-retention.html`,
  abuse: `${AWS_DOCS}/abuse-detection.html`,
  review: `${AWS_DOCS}/automated-review-human-review.html`,
  efsAws: `${AWS_DOCS}/anthropic-efs-enterprise-data-controls.html`,
  logging: `${AWS_DOCS}/model-invocation-logging.html`,
  stgb: "https://www.gesetze-im-internet.de/stgb/__203.html",
  stberg: "https://www.gesetze-im-internet.de/stberg/__62a.html",
  brao: "https://www.gesetze-im-internet.de/brao/__43e.html",
  dsgvo: "https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679",
};

const modelCard = (id: string) =>
  `${AWS_DOCS}/model-card-anthropic-claude-${id}.html`;

const MODELS = [
  { name: "Claude Opus 5.5", id: "opus-5-5", retention: "Nein", eu: "Ja" },
  { name: "Claude Sonnet 5.5", id: "sonnet-5-5", retention: "Nein", eu: "Ja" },
  { name: "Claude Haiku 5.5", id: "haiku-5-5", retention: "Nein", eu: "Ja" },
  {
    name: "Claude Sonnet 5.6",
    id: "sonnet-5-6",
    retention: "Nein",
    eu: "Nein, nur global",
  },
  {
    name: "Claude Opus 5.6",
    id: "opus-5-6",
    retention: "Ja, bis zu 30 Tage",
    eu: "Nein, nur global",
  },
  {
    name: "Claude Fable 5.2",
    id: "fable-5-2",
    retention: "Ja, bis zu 30 Tage",
    eu: "Nein, nur global",
  },
];

const CHECK_COMMAND =
  "aws bedrock get-account-data-retention --region eu-central-1";

const SET_COMMAND =
  "aws bedrock put-account-data-retention --mode none --region eu-central-1";

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Zero Data Retention: Wann Claude wirklich nichts speichert
        </BlogHero.Headline>

        <GeoSummary>
          Claude Zero Data Retention bedeutet, dass Prompts und Antworten nach
          der Verarbeitung nicht gespeichert werden. In den Claude-Apps gibt es
          das nicht, bei Anthropic direkt nur mit Freigabe. Auf Amazon Bedrock
          entscheidet das Modell: Opus 5.5, Sonnet und Haiku laufen ohne
          Speicherpflicht, Opus 5.6 und Fable verlangen bis zu 30 Tage.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>8 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-23">23. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-zero-data-retention/konzept.png"
          alt="Übersicht in drei Spalten: Claude-Apps ohne Null-Speicherung, Claude API von Anthropic nur mit Freigabe je Organisation und eigener Berechtigung für Opus 5.6 und Fable, Amazon Bedrock je nach Modell"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Claude Zero Data Retention, kurz ZDR oder auf Deutsch
              Null-Speicherung, ist für Kanzleien und Unternehmen mit
              vertraulichen Daten oft die erste Frage. Die Antwort hängt an drei
              Dingen: am Zugang, am Modell und an einer Einstellung, die Sie
              selbst setzen. Stand 23. Dezember 2026:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Claude-Apps:</strong> keine Null-Speicherung für Chat
                und Cowork, auch nicht in Team und Enterprise.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Claude API und Claude Code in Enterprise:</strong>{" "}
                möglich, aber nur nach Freigabe durch Anthropic.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Amazon Bedrock:</strong> Die meisten Claude-Modelle
                laufen ohne Speicherpflicht. Opus 5.6 und Fable sind die
                Ausnahme.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Für Kanzleien:</strong> Null-Speicherung hilft, ersetzt
                aber weder den Vertrag noch die Wahl der Region.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="modelle">
              Amazon Bedrock: Das Modell entscheidet
            </Typo.H2>
            <Typo.Paragraph>
              Wer Claude über AWS in Frankfurt nutzt, sollte zwei Fragen
              zusammen stellen: Muss das Modell speichern, und rechnet es nur in
              der EU? Beides steht bei AWS auf verschiedenen Seiten. Hier ist es
              in einer Tabelle:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Modell</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Speicherpflicht</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    EU-Profil ab Frankfurt
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {MODELS.map((model) => (
                  <DataTable.Row key={model.id}>
                    <DataTable.Cell bold>
                      <Ext href={modelCard(model.id)}>{model.name}</Ext>
                    </DataTable.Cell>
                    <DataTable.Cell>{model.retention}</DataTable.Cell>
                    <DataTable.Cell>{model.eu}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              <strong>Hinweis vom 29. Dezember 2026:</strong> Für Claude Fable
              5.2 gibt es auf Bedrock seit dem 23. Dezember ein EU-Profil. Die
              Speicherpflicht bleibt. Den aktuellen Stand lesen Sie im Beitrag{" "}
              <Link href="/blog/claude-fable-5-2" className={linkClass}>
                Claude Fable 5.2 in der EU
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Die Spalte zur Speicherpflicht folgt der{" "}
              <Ext href={SRC.abuse}>AWS-Liste zur Missbrauchserkennung</Ext>.
              Dort stehen Opus 5.6 sowie Fable 5, 5.1 und 5.2. Eine Sonderregel
              gilt für Kunden im Cyber Verification Program, einem Programm für
              Sicherheitsforschung: Bei ihnen speichert AWS auch bei anderen
              Modellen.
            </Typo.Paragraph>
            <Typo.H3>Was bei Opus 5.6 und Fable gespeichert wird</Typo.H3>
            <Typo.Paragraph>
              Anthropic nennt diese Modelle „Covered Models“. Der Grund: Manche
              Angriffe werden erst{" "}
              <Ext href={SRC.covered}>über viele Anfragen hinweg</Ext> sichtbar.
              AWS bewahrt deshalb{" "}
              <Ext href={SRC.review}>alle Ein- und Ausgaben</Ext> auf, nicht nur
              auffällige. Markierte Fälle prüfen Mitarbeiter von AWS, bei
              globalem Profil in den USA. Die Inhalte gehen nicht an Anthropic,
              nur Angaben zum Fall wie Fallnummer, Konto-ID und Ergebnis.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Heimlich passiert das nicht. Bedrock lehnt Anfragen an diese
              Modelle ab, bis Sie den Modus <code>aws_review</code> setzen. Die
              Falle liegt woanders: Wer <code>aws_review</code> schon für Fable
              eingeschaltet hat, speichert{" "}
              <Ext href={SRC.covered}>auch bei Opus 5.6</Ext>. Was der Wechsel
              sonst bedeutet, steht im Beitrag zu{" "}
              <Link href="/blog/claude-opus-5-6" className={linkClass}>
                Claude Opus 5.6
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="zugang">
              Welcher Claude-Zugang bietet Null-Speicherung?
            </Typo.H2>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Zugang</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Null-Speicherung</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Was gilt</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Free, Pro, Max, Ultra</DataTable.Cell>
                  <DataTable.Cell>Nein</DataTable.Cell>
                  <DataTable.Cell>
                    Gelöschte Chats verschwinden{" "}
                    <Ext href={SRC.consumer}>innerhalb von 30 Tagen</Ext> von
                    den Servern.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Team und Enterprise: Chat, Cowork, Artifacts, Claude in
                    Chrome
                  </DataTable.Cell>
                  <DataTable.Cell>Nein</DataTable.Cell>
                  <DataTable.Cell>
                    <Ext href={SRC.retention}>Ausdrücklich ausgenommen</Ext>.
                    Chats bleiben im Produkt gespeichert.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Claude Code in Enterprise
                  </DataTable.Cell>
                  <DataTable.Cell>Mit Freigabe</DataTable.Cell>
                  <DataTable.Cell>
                    Nur für <Ext href={SRC.codeZdr}>qualifizierte Konten</Ext>,
                    nicht selbst einschaltbar. Opus 5.6 und Fable nur mit
                    eigener Berechtigung.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Claude API von Anthropic</DataTable.Cell>
                  <DataTable.Cell>Mit Freigabe</DataTable.Cell>
                  <DataTable.Cell>
                    Ohne Freigabe löscht Anthropic in der Regel{" "}
                    <Ext href={SRC.commercial}>innerhalb von 30 Tagen</Ext>.
                    Opus 5.6 und Fable nur mit eigener Berechtigung.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Amazon Bedrock</DataTable.Cell>
                  <DataTable.Cell>Je nach Modell</DataTable.Cell>
                  <DataTable.Cell>
                    Es gelten die{" "}
                    <Ext href={SRC.awsRetention}>Regeln von AWS</Ext>, nicht die
                    Zusage von Anthropic.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.H3>So bekommen Sie die Freigabe bei Anthropic</Typo.H3>
            <Typo.Paragraph>
              Sie fragen beim Vertrieb oder bei Ihrem Account-Team an. Die
              Freigabe gilt <Ext href={SRC.zdrScope}>je Organisation</Ext>, eine
              neue Organisation braucht also eine neue. Auf der Claude Platform
              sehen Sie den Stand unter „Settings“, „Privacy Controls“, „Data
              retention period“.
            </Typo.Paragraph>
            <Typo.H3>Was trotz Freigabe gespeichert wird</Typo.H3>
            <Typo.Paragraph>
              Die Freigabe gilt nicht automatisch für jedes Modell. Opus 5.6 und
              Fable verlangen{" "}
              <Ext href={SRC.retention}>auch bei Anthropic 30 Tage</Ext>{" "}
              Speicherung, solange Ihre Organisation dafür nicht eigens
              berechtigt ist.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Außerdem brauchen einige Funktionen der Claude API Speicher und
              sind{" "}
              <Ext href={SRC.retention}>
                von der Null-Speicherung ausgenommen
              </Ext>
              . Verlassen Sie sich nicht darauf, dass die API solche Aufrufe
              blockiert:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Batch-Verarbeitung:</strong> 29 Tage.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Files API:</strong> bis Sie die Datei löschen oder ihr
                Ablaufdatum erreicht ist.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Code-Ausführung:</strong> bis zu 30 Tage.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>MCP-Connector:</strong> Anthropic speichert die
                ausgetauschten Daten nach seiner Standardregel. Beim Anbieter
                des MCP-Servers gelten zusätzlich dessen Regeln.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="abgrenzung">
              Was Zero Data Retention nicht bedeutet
            </Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                <strong>Nicht dasselbe wie „kein Training“.</strong> Mit Daten
                gewerblicher Kunden trainiert Anthropic{" "}
                <Ext href={SRC.opusChangelog}>
                  nicht ohne ausdrückliche Zustimmung
                </Ext>
                . Das gilt auch, wenn gespeichert wird.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Keine Aussage über den Ort.</strong> Sonnet 5.6 hat auf
                Bedrock keine Speicherpflicht, kann ab Frankfurt aber weltweit
                verarbeitet werden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Kein Ersatz für den Vertrag.</strong> Auch ohne
                Speicherung werden Daten verarbeitet. Personenbezogene Daten im
                Auftrag brauchen einen Vertrag nach{" "}
                <Ext href={SRC.dsgvo}>Artikel 28 DSGVO</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Nicht ganz ohne Ausnahme.</strong> Wird eine Sitzung in
                Claude Code wegen eines Verstoßes markiert, kann Anthropic sie{" "}
                <Ext href={SRC.codeZdr}>bis zu 2 Jahre</Ext> aufbewahren. AWS
                darf Inhalte speichern, die als{" "}
                <Ext href={SRC.abuse}>Darstellung von Kindesmissbrauch</Ext>{" "}
                erkannt werden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gilt nicht für Ihren Rechner.</strong> Claude Code legt
                Sitzungen{" "}
                <Ext href={SRC.codeData}>standardmäßig 30 Tage im Klartext</Ext>{" "}
                auf dem Gerät ab. Die Frist ändern Sie mit{" "}
                <code>cleanupPeriodDays</code>.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="einrichten">
              Null-Speicherung auf Bedrock einstellen: 5 Schritte
            </Typo.H2>
            <Typo.Paragraph>
              Bei Opus 5.5, Sonnet und Haiku speichert Bedrock zur
              Missbrauchserkennung nichts, egal welcher Modus gesetzt ist. Der
              Modus <code>none</code> ist trotzdem sinnvoll: Er wirkt als
              Sperre. Ruft jemand ein Modell mit Speicherpflicht auf, kommt eine{" "}
              <Ext href={SRC.awsRetention}>Fehlermeldung</Ext>, solange AWS Ihr
              Konto dafür nicht freigegeben hat.
            </Typo.Paragraph>
            <Typo.H3>1. Stand prüfen</Typo.H3>
            <Typo.Paragraph>
              Der Modus gilt je Region. Prüfen Sie jede Region, die Sie nutzen:
            </Typo.Paragraph>
            <CodeBlock language="bash" fileName="AWS CLI">
              {CHECK_COMMAND}
            </CodeBlock>
            <Typo.H3>2. Modus auf none setzen</Typo.H3>
            <CodeBlock language="bash" fileName="AWS CLI">
              {SET_COMMAND}
            </CodeBlock>
            <Typo.Paragraph>
              Der Befehl gilt für den Endpunkt <code>bedrock-runtime</code>.
              Nutzen Sie auch <code>bedrock-mantle</code>, setzen Sie den Modus
              dort <Ext href={SRC.awsRetention}>getrennt per API</Ext>. Einen
              Schalter in der AWS-Konsole gab es zum Start nicht.
            </Typo.Paragraph>
            <Typo.H3>3. Projekte kontrollieren</Typo.H3>
            <Typo.Paragraph>
              Eine Einstellung am Projekt schlägt die am Konto. Ein einzelnes
              Projekt mit <code>aws_review</code> hebt Ihre Sperre dort also
              auf.
            </Typo.Paragraph>
            <Typo.H3>4. Änderungen sperren</Typo.H3>
            <Typo.Paragraph>
              Eine Service Control Policy mit dem Schlüssel{" "}
              <code>bedrock:DataRetentionMode</code> verhindert, dass jemand den
              Modus später ändert. AWS zeigt dafür{" "}
              <Ext href={SRC.awsRetention}>ein fertiges Beispiel</Ext>. Für{" "}
              <code>bedrock-mantle</code> gibt es einen eigenen Schlüssel. Neue
              Projekte legen Sie danach ausdrücklich mit dem Modus{" "}
              <code>none</code> an, sonst lehnt AWS sie ab.
            </Typo.Paragraph>
            <Typo.H3>5. Eigene Protokolle prüfen</Typo.H3>
            <Typo.Paragraph>
              Die{" "}
              <Ext href={SRC.logging}>Protokollierung der Modellaufrufe</Ext>{" "}
              ist in Bedrock standardmäßig aus. Ist sie an, landen Ein- und
              Ausgaben in Ihrem eigenen AWS-Konto, unabhängig vom Speichermodus.
              Wie der Aufbau insgesamt aussieht, zeigt der Beitrag zu{" "}
              <Link
                href="/blog/claude-cowork-bedrock-dsgvo"
                className={linkClass}
              >
                Claude Cowork über Bedrock
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="opus-fable">
              Opus 5.6 und Fable ohne Speicherung: zwei Wege
            </Typo.H2>
            <BlogImage
              src="/blog/claude-zero-data-retention/wege.png"
              alt="Vergleich für Opus 5.6 auf Amazon Bedrock: Im Standard liegen die Daten bis zu 30 Tage bei AWS und AWS prüft. Mit freigegebener Null-Speicherung wird nichts gespeichert. In der EFS-Vorschau liegen lesbare Kopien bis zu 30 Tage im eigenen S3-Bucket und Sie prüfen selbst."
              width={1200}
              height={675}
            />
            <Typo.H3>Weg 1: Freigabe für Ihr Konto</Typo.H3>
            <Typo.Paragraph>
              AWS prüft{" "}
              <Ext href={SRC.awsRetention}>jedes Konto und jedes Modell</Ext>{" "}
              einzeln, in Abstimmung mit Anthropic. Ansprechpartner ist Ihr AWS
              Account Manager. Das Programm Enterprise Frontier Safeguards ist
              dafür bei Opus 5.6{" "}
              <Ext href={SRC.opusChangelog}>nicht erforderlich</Ext>. Bei Opus
              5.6 ist die Freigabe für die{" "}
              <Ext href={SRC.covered}>eigene interne Nutzung</Ext> gedacht und
              für Produkte, deren Nutzer Claude nicht selbst Anweisungen geben
              können.
            </Typo.Paragraph>
            <Typo.H3>Weg 2: Enterprise Frontier Safeguards (EFS)</Typo.H3>
            <Typo.Paragraph>
              Die Idee von EFS: Gespeichert wird weiter, aber in Ihrem eigenen
              Speicher und mit Ihrem Schlüssel. Auffällige Fälle prüfen Ihre
              Leute. Null-Speicherung heißt hier also „nicht beim Anbieter“. Bei{" "}
              <Ext href={SRC.efsAnthropic}>Anthropic direkt</Ext> ist das
              Programm für berechtigte Organisationen in der Beta.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Auf Bedrock ist es komplizierter. Laut{" "}
              <Ext href={SRC.efsAws}>AWS</Ext> können berechtigte EFS-Kunden
              Opus 5.6 bis zu dessen Abschaltung intern mit Null-Speicherung
              nutzen, Fable mindestens bis zum 30. Juni 2027. Der eigene
              Speicher ist dagegen noch eine Vorschau, und wer ihr beitritt,
              gibt die Null-Speicherung für die angemeldeten Konten auf. Für
              Kanzleien spricht derzeit einiges dagegen:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Nur zum Testen.</strong> AWS rät zu einem Testkonto und
                davon ab, regulierte Daten wie personenbezogene Daten zu senden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Neue Datenhaltung.</strong> Lesbare Kopien aller
                Anfragen liegen bis zu 30 Tage im eigenen S3-Bucket. Den müssen
                Sie absichern.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Fristen.</strong> Auf einen Prüffall müssen Sie binnen 7
                Kalendertagen antworten, sonst kann Bedrock Ihre Anfragen
                stoppen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Prüfort.</strong> Die automatische Prüfung läuft in
                Nord-Virginia und Irland, nicht in Frankfurt.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Eine Gebühr für EFS gibt es nicht. Sie zahlen Speicher, Schlüssel
              und gegebenenfalls Datentransfer bei AWS.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kanzleien">
              Was das für Kanzleien und Berufsgeheimnisträger heißt
            </Typo.H2>
            <Typo.Paragraph>
              Nach <Ext href={SRC.stgb}>§ 203 StGB</Ext> dürfen Steuerberater
              und Rechtsanwälte Geheimnisse gegenüber mitwirkenden Personen
              offenbaren, soweit das für deren Tätigkeit erforderlich ist. Das
              Berufsrecht regelt in <Ext href={SRC.stberg}>§ 62a StBerG</Ext>{" "}
              und <Ext href={SRC.brao}>§ 43e BRAO</Ext>, was dafür nötig ist,
              unter anderem:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Sie wählen den Dienstleister sorgfältig aus.
              </Typo.ListItem>
              <Typo.ListItem>
                Der Vertrag steht in Textform und verpflichtet zur
                Verschwiegenheit, mit Belehrung über die strafrechtlichen
                Folgen.
              </Typo.ListItem>
              <Typo.ListItem>
                Der Dienstleister darf sich nur so weit Kenntnis verschaffen,
                wie es für den Vertrag erforderlich ist.
              </Typo.ListItem>
              <Typo.ListItem>
                Der Vertrag legt fest, ob weitere Personen eingesetzt werden
                dürfen.
              </Typo.ListItem>
              <Typo.ListItem>
                Bei Leistungen im Ausland muss der Schutz der Geheimnisse
                grundsätzlich mit dem im Inland vergleichbar sein.
              </Typo.ListItem>
              <Typo.ListItem>
                Dient die Leistung unmittelbar einem einzelnen Mandat, muss der
                Mandant einwilligen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Null-Speicherung kommt in diesen Vorschriften nicht vor. Sie ist
              also kein Freibrief. Sie macht die Lage aber einfacher: Was nicht
              gespeichert ist, kann später niemand lesen, auch kein Prüfer in
              den USA. Unsere Linie für Mandantendaten: ein Modell ohne
              Speicherpflicht, das EU-Profil, der Modus <code>none</code> mit
              Sperre und ein passender Vertrag. Das ist eine Einordnung, keine
              Rechtsberatung. Mehr dazu für{" "}
              <Link
                href="/branchen/steuerberater/claude-cowork"
                className={linkClass}
              >
                Steuerberater
              </Link>{" "}
              und{" "}
              <Link
                href="/branchen/anwaelte/ki-anwaltskanzlei-43e-brao"
                className={linkClass}
              >
                Anwaltskanzleien
              </Link>
              .
            </Typo.Paragraph>
            <Typo.H3>So lösen wir das bei Bluebatch</Typo.H3>
            <Typo.Paragraph>
              Unser Private Claude AI Gateway läuft bei AWS in Frankfurt. Es
              hält Verbrauch und Kosten fest, keine Inhalte. Modelle ohne
              EU-Profil bieten wir dort nicht an, derzeit also weder Opus 5.6
              und Sonnet 5.6 noch Fable. Verträge und Unterauftragnehmer finden
              Sie auf der Seite{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude Datenschutz
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Hat Claude Zero Data Retention?",
                  answer:
                    "Ja, aber nicht überall. Bei Anthropic gibt es Null-Speicherung für die Claude API und für Claude Code in Enterprise, jeweils nur nach Freigabe. Auf Amazon Bedrock laufen Opus 5.5, Sonnet und Haiku ohne Speicherpflicht. Für Opus 5.6 und Fable braucht Ihr Konto eine Freigabe.",
                },
                {
                  question:
                    "Gibt es Zero Data Retention für Claude Pro oder Team?",
                  answer:
                    "Nein. Free, Pro, Max und Ultra sind ausgenommen, ebenso die Oberflächen von Claude Team und Enterprise. Die einzige Ausnahme ist Claude Code in Claude Enterprise, und auch das nur für qualifizierte Konten nach Freischaltung durch Anthropic.",
                },
                {
                  question: "Gilt Zero Data Retention auch für Claude Cowork?",
                  answer:
                    "In Claude Enterprise nicht, dort sind Cowork-Sitzungen ausdrücklich ausgenommen. Läuft Cowork über Amazon Bedrock, gilt die Einstellung Ihres AWS-Kontos. Mit einem Modell ohne Speicherpflicht speichert Bedrock die Inhalte dann nicht zur Missbrauchserkennung.",
                },
                {
                  question:
                    "Wie verhindere ich, dass Claude meine Daten speichert?",
                  answer:
                    "In den Claude-Apps können Sie Chats löschen, sie verschwinden dann innerhalb von 30 Tagen von den Servern. Ohne Speicherung geht es zum Beispiel über die Claude API oder Claude Code in Enterprise, jeweils mit Freigabe, oder über Amazon Bedrock mit einem Modell ohne Speicherpflicht und dem Modus none. Opus 5.6 und Fable brauchen überall eine eigene Berechtigung.",
                },
                {
                  question: "Speichert Claude meine Daten für immer?",
                  answer:
                    "In den Privatplänen bleiben Chats, bis Sie sie löschen. Haben Sie der Verbesserung der Modelle zugestimmt, kann Anthropic Daten in de-identifizierter Form bis zu 5 Jahre aufbewahren. Bei der Claude API löscht Anthropic Ein- und Ausgaben in der Regel innerhalb von 30 Tagen. Bei Verstößen gegen die Nutzungsregeln sind es bis zu 2 Jahre.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Zero Data Retention
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen wissen, ob Ihr Claude-Zugang Daten speichert? Wir
              prüfen mit Ihnen Modell, Region und Speichermodus.{" "}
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
          <BlogLayout.NavigationItem idLink="modelle">
            Bedrock: Modelle
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="zugang">
            Zugänge im Vergleich
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="abgrenzung">
            Was es nicht bedeutet
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="einrichten">
            In 5 Schritten einstellen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="opus-fable">
            Opus 5.6 und Fable
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kanzleien">
            Kanzleien
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="faq">
            FAQ
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="naechster-schritt">
            Nächster Schritt
          </BlogLayout.NavigationItem>
        </BlogLayout.Navigation>
      </BlogLayout>
    </>
  );
}

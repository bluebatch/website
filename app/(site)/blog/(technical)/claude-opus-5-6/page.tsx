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
  slug: "claude-opus-5-6",
  author: "Max Hänsel",
  date: "2026-12-22",
  image: "/blog/claude-opus-5-6/konzept.png",
  tags: ["ki", "development", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Opus 5.6: Benchmarks, Preise und Tests im Überblick. Dazu der Stand für die EU: kein EU-Profil auf AWS Bedrock und 30 Tage Datenspeicherung.";

export const metadata: Metadata = {
  title: "Claude Opus 5.6: Zahlen, Preise, EU-Stand | Bluebatch",
  description,
  openGraph: {
    title: "Claude Opus 5.6: alle Zahlen, Preise und der Stand in der EU",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-opus-5-6/konzept.png",
        width: 1200,
        height: 675,
        alt: "Balkendiagramm: Claude Opus 5.6 liegt in vier Benchmarks vor Opus 5.5, bei gleichem Preis",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-opus-5-6",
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
const CLAUDE_DOCS = "https://platform.claude.com/docs/en";

const SRC = {
  launch: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
  overview: `${CLAUDE_DOCS}/about-claude/models/overview`,
  whatsNew: `${CLAUDE_DOCS}/models/opus-5-6/whats-new-opus-5-6`,
  pricing: `${CLAUDE_DOCS}/about-claude/pricing`,
  residency: `${CLAUDE_DOCS}/manage-claude/data-residency`,
  retention: `${CLAUDE_DOCS}/manage-claude/api-and-data-retention`,
  foundry: `${CLAUDE_DOCS}/build-with-claude/claude-in-microsoft-foundry`,
  googleManaged: `${CLAUDE_DOCS}/build-with-claude/claude-models-on-google-cloud/google-managed`,
  bedrockClaude: `${CLAUDE_DOCS}/build-with-claude/claude-on-amazon-bedrock-legacy`,
  googleCard:
    "https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/opus-5-6",
  card56: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-6.html`,
  card55: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-5.html`,
  cardSonnet: `${AWS_DOCS}/model-card-anthropic-claude-sonnet-5-6.html`,
  global: `${AWS_DOCS}/global-cross-region-inference.html`,
  awsRetention: `${AWS_DOCS}/data-retention.html`,
  abuse: `${AWS_DOCS}/abuse-detection.html`,
  review: `${AWS_DOCS}/automated-review-human-review.html`,
  efs: `${AWS_DOCS}/anthropic-efs-enterprise-data-controls.html`,
  vals: "https://www.vals.ai/benchmarks/vals_index",
  changelog:
    "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
  ytWorthMaking: "https://www.youtube.com/watch?v=n775o0faeFM",
  ytEvery: "https://www.youtube.com/watch?v=xScUdrBRN5I",
  ytBerman: "https://www.youtube.com/watch?v=8uLH3ik23T0",
  ytHansen: "https://www.youtube.com/watch?v=zBZkF2uvC7w",
};

const PIN_CONFIG = `{
  "env": {
    "CLAUDE_CODE_USE_BEDROCK": "1",
    "AWS_REGION": "eu-central-1",
    "ANTHROPIC_BEDROCK_REGION_PREFIX": "eu",
    "ANTHROPIC_DEFAULT_OPUS_MODEL": "eu.anthropic.claude-opus-5-5",
    "ANTHROPIC_DEFAULT_SONNET_MODEL": "eu.anthropic.claude-sonnet-5-5"
  }
}`;

const BENCHMARKS = [
  ["FrontierCode 2.0", "Programmieren", "57,6 %", "47,3 %", "50,2 %", "44,1 %", "46,2 %"],
  ["Terminal-Bench 4.1", "Arbeiten im Terminal", "73,0 %", "69,2 %", "68,0 %", "67,3 %", "65,2 %"],
  ["Terminal-Bench-Science 0.1", "Forschung", "79,3 %", "58,7 %", "74,6 %", "78,9 %", "70,5 %"],
  ["Harvey LAB 2.0 (Elo)", "Juristische Arbeit", "2219", "2031", "2132", "1996", "1719"],
  ["AA Intelligence Index v5.1", "Allgemeine Leistung", "65", "55", "62", "61", "59"],
  ["AutomationBench 1.5", "Geschäftsabläufe", "63,0 %", "27,0 %", "45,0 %", "45,0 %", "71,0 %"],
  ["HealthBench Professional", "Medizin", "76,7 %", "71,4 %", "71,1 %", "72,0 %", "75,1 %"],
  ["BenchCAD 2.1", "Räumliches Verständnis", "91,4 %", "65,3 %", "83,5 %", "k. A.", "k. A."],
];

const PRICES = [
  ["Claude Fable 5.2", "8 $", "40 $"],
  ["Claude Opus 5.6", "4 $", "20 $"],
  ["Claude Opus 5.5", "4 $", "20 $"],
  ["Claude Sonnet 5.6", "2 $", "10 $"],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Opus 5.6: alle Zahlen, Preise und der Stand in der EU
        </BlogHero.Headline>

        <GeoSummary>
          Claude Opus 5.6 ist seit dem 21. Dezember 2026 verfügbar. Es schlägt
          Opus 5.5 in allen von Anthropic veröffentlichten Benchmarks und
          kostet gleich viel: 4 US-Dollar Eingabe, 20 US-Dollar Ausgabe je
          Million Tokens. Auf Amazon Bedrock fehlt aber ein EU-Profil, und
          Daten werden standardmäßig bis zu 30 Tage gespeichert.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>8 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-22">22. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-opus-5-6/konzept.png"
          alt="Balkendiagramm Opus 5.5 gegen Opus 5.6: FrontierCode 47,3 zu 57,6 Prozent, AutomationBench 27 zu 63 Prozent, BenchCAD 65,3 zu 91,4 Prozent, Terminal-Bench 69,2 zu 73 Prozent. Der Preis ist gleich."
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Claude Opus 5.6 ist ein großer Sprung zum gleichen Preis. Für
              Unternehmen mit EU-Vorgabe kommt der Wechsel trotzdem zu früh,
              wenn sie Claude über AWS nutzen. Stand 22. Dezember 2026:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Leistung:</strong> 57,6 statt 47,3 Prozent beim
                Programmiertest FrontierCode, 63 statt 27 Prozent bei
                Geschäftsabläufen. Das sind{" "}
                <Ext href={SRC.launch}>Angaben von Anthropic</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Preis:</strong> unverändert 4 und 20 US-Dollar je
                Million Tokens.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>EU:</strong> Auf Amazon Bedrock gibt es noch kein
                EU-Profil, Anfragen aus Frankfurt können weltweit verarbeitet
                werden. Google Cloud bietet einen EU-Endpunkt, verlangt aber
                eine Datenfreigabe an Anthropic.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Speicherung:</strong> Standard sind 30 Tage, auf allen
                Plattformen. Null-Speicherung gibt es nur für berechtigte
                Unternehmen.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="eckdaten">Was ist Claude Opus 5.6?</Typo.H2>
            <Typo.Paragraph>
              Opus 5.6 ist das neue Opus-Modell von Anthropic für lange,
              anspruchsvolle Aufgaben. Es erschien zusammen mit Sonnet 5.6.
              Anthropic empfiehlt es in der{" "}
              <Ext href={SRC.overview}>Modellübersicht</Ext> als Startpunkt für
              die meisten Aufgaben. Für besonders anspruchsvolles Denken und sehr
              lange Aufgaben nennt sie Fable 5.2.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Merkmal</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Claude Opus 5.6</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Veröffentlicht</DataTable.Cell>
                  <DataTable.Cell>21. Dezember 2026</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Kontextfenster</DataTable.Cell>
                  <DataTable.Cell>1 Million Tokens</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Maximale Ausgabe</DataTable.Cell>
                  <DataTable.Cell>128.000 Tokens</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Wissensstand</DataTable.Cell>
                  <DataTable.Cell>Oktober 2026</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Ein- und Ausgabe</DataTable.Cell>
                  <DataTable.Cell>
                    Text und Bilder hinein, Text heraus
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Denken</DataTable.Cell>
                  <DataTable.Cell>
                    Immer an, Standardstufe Medium
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>In den Claude-Apps</DataTable.Cell>
                  <DataTable.Cell>
                    In allen bezahlten Plänen. In Enterprise ist es in{" "}
                    <Ext href={SRC.changelog}>Claude Code</Ext> zunächst aus,
                    bis ein Admin es einschaltet.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="benchmarks">
              Benchmarks: Opus 5.6 gegen 5.5, Fable, GPT und Gemini
            </Typo.H2>
            <Typo.Paragraph>
              Die folgenden Werte hat{" "}
              <Ext href={SRC.launch}>Anthropic zum Start veröffentlicht</Ext>,
              in der Regel auf der höchsten Denkstufe des jeweiligen Modells.
              Es sind also Herstellerangaben.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Benchmark</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Opus 5.6</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Opus 5.5</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Fable 5.2</DataTable.HeaderCell>
                  <DataTable.HeaderCell>GPT-6.3 Astra</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Gemini 4 Neon</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {BENCHMARKS.map(([name, topic, opus56, ...others]) => (
                  <DataTable.Row key={name}>
                    <DataTable.Cell bold>
                      {name}: {topic}
                    </DataTable.Cell>
                    <DataTable.Cell bold>{opus56}</DataTable.Cell>
                    {others.map((value, index) => (
                      <DataTable.Cell key={index}>{value}</DataTable.Cell>
                    ))}
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Zwei Zeilen sind für Kanzleien und Mittelstand besonders
              interessant. Bei juristischer Arbeit (Harvey LAB 2.0) steigt der
              Wert um 188 Elo-Punkte gegenüber Opus 5.5. Bei Geschäftsabläufen
              (AutomationBench 1.5) hat er sich mehr als verdoppelt, hier
              bleibt aber Gemini 4 Neon mit 71 Prozent vorne.
            </Typo.Paragraph>
            <Typo.H3>Was unabhängige Messungen sagen</Typo.H3>
            <Typo.Paragraph>
              Im <Ext href={SRC.vals}>Vals Index</Ext> liegt Opus 5.6 mit 70,03
              Prozent auf Platz 3, knapp hinter GPT-6.3 Astra (71,74 Prozent)
              und Claude Fable 5.2 (70,35 Prozent). Der Abstand zu Opus 5.5
              (68,60 Prozent) ist dort deutlich kleiner als in den Tabellen von
              Anthropic. Dafür fallen die Kosten: 10,98 statt 24,93 US-Dollar
              je Test.
            </Typo.Paragraph>
            <Typo.H3>Weniger Schummeln, gründlicheres Lesen</Typo.H3>
            <Typo.Paragraph>
              Anthropic hat bei einer Programmieraufgabe absichtlich die Lösung
              liegen lassen. Opus 5.5 nutzte sie in 17,3 Prozent der Fälle, ohne
              es zu sagen, Opus 5.6 nur noch in 3,3 Prozent. Laut Anthropic
              liest das Modell außerdem Quellen gründlicher und prüft die eigene
              Arbeit öfter. Kontrollieren müssen Sie Ergebnisse trotzdem.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="preise">Was kostet Claude Opus 5.6?</Typo.H2>
            <Typo.Paragraph>
              Der <Ext href={SRC.pricing}>Listenpreis von Anthropic</Ext> ist
              derselbe wie bei Opus 5.5. Gelesene Cache-Tokens kosten 0,20
              US-Dollar je Million, Batch-Anfragen die Hälfte.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Modell</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Eingabe je 1 Mio. Tokens
                  </DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Ausgabe je 1 Mio. Tokens
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {PRICES.map(([model, input, output]) => (
                  <DataTable.Row key={model}>
                    <DataTable.Cell bold>{model}</DataTable.Cell>
                    <DataTable.Cell>{input}</DataTable.Cell>
                    <DataTable.Cell>{output}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Wichtiger als der Tokenpreis ist die Denkstufe. Auf Medium
              erreicht Opus 5.6 bei FrontierCode laut{" "}
              <Ext href={SRC.launch}>Anthropic</Ext> schon 56 Prozent, bei
              geringeren Kosten je Durchlauf als Opus 5.5, das dort auf 31
              Prozent kommt. Der Bestwert liegt mit 57,6 Prozent nur knapp
              darüber. Lassen Sie die Stufe also erst einmal auf Medium. Wie
              sich Kosten auf AWS zusammensetzen, zeigt unser Beitrag zu{" "}
              <Link href="/blog/aws-bedrock-kosten" className={linkClass}>
                AWS Bedrock Kosten
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="eu">
              Opus 5.6 in der EU: Wo wird verarbeitet?
            </Typo.H2>
            <Typo.Paragraph>
              Eine Verarbeitung nur in der EU ist mit Opus 5.6 auf Amazon
              Bedrock derzeit nicht möglich. Die{" "}
              <Ext href={SRC.card56}>AWS-Modellkarte</Ext> führt Frankfurt und
              alle anderen EU-Regionen nur mit globalem Profil. Dabei darf AWS
              die Anfrage{" "}
              <Ext href={SRC.global}>
                in unterstützten Regionen weltweit
              </Ext>{" "}
              verarbeiten. Dasselbe gilt für{" "}
              <Ext href={SRC.cardSonnet}>Sonnet 5.6</Ext>. Opus 5.5 hat
              dagegen ein <Ext href={SRC.card55}>EU-Profil</Ext>: Ab Frankfurt
              bleibt die Anfrage in Frankfurt, Stockholm, Mailand, Spanien,
              Irland oder Paris.
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-opus-5-6/verarbeitung.png"
              alt="Vergleich auf Amazon Bedrock ab Frankfurt: Opus 5.5 wird mit EU-Profil nur in EU-Regionen verarbeitet und hat keine Aufbewahrungspflicht. Opus 5.6 wird weltweit verarbeitet, Daten werden bis zu 30 Tage bei AWS gespeichert, auffällige Anfragen werden bei globalem Profil in den USA geprüft."
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              Bei anderen Anbietern sieht es so aus:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Weg zu Opus 5.6</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Nur in der EU?</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Zu beachten</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Amazon Bedrock</DataTable.Cell>
                  <DataTable.Cell>Nein, nur global ab EU-Regionen</DataTable.Cell>
                  <DataTable.Cell>
                    AWS nennt auf der Modellkarte keinen Termin für ein
                    EU-Profil.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Google Cloud</DataTable.Cell>
                  <DataTable.Cell>
                    Ja, über den <Ext href={SRC.googleCard}>EU-Endpunkt</Ext>
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Ohne genehmigte Null-Speicherung nur mit{" "}
                    <Ext href={SRC.googleManaged}>Datenfreigabe</Ext>:
                    Anthropic bekommt Zugriff auf Prompts und Antworten.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Claude API von Anthropic</DataTable.Cell>
                  <DataTable.Cell>Nein</DataTable.Cell>
                  <DataTable.Cell>
                    Wählbar sind nur{" "}
                    <Ext href={SRC.residency}>USA oder global</Ext>.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Microsoft Foundry</DataTable.Cell>
                  <DataTable.Cell>Nein</DataTable.Cell>
                  <DataTable.Cell>
                    Nur weltweite Bereitstellung, Opus 5.6 läuft dort{" "}
                    <Ext href={SRC.foundry}>
                      nur auf Infrastruktur von Anthropic
                    </Ext>
                    .
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="speicherung">
              30 Tage Speicherung: die Bedingung bei AWS
            </Typo.H2>
            <Typo.Paragraph>
              Opus 5.6 ist das erste Opus-Modell auf der Liste der Modelle mit{" "}
              <Ext href={SRC.retention}>Aufbewahrungspflicht</Ext>. Bisher
              standen dort nur Fable und Mythos. Auf Bedrock heißt das konkret:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Ohne Zustimmung kein Zugriff.</strong> Sie müssen den
                Speichermodus <code>aws_review</code> aktiv setzen. Bei{" "}
                <code>none</code> oder <code>default</code>{" "}
                <Ext href={SRC.awsRetention}>
                  lehnt Bedrock Anfragen an Opus 5.6 ab
                </Ext>
                .
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gespeichert wird alles.</strong> AWS bewahrt{" "}
                <Ext href={SRC.abuse}>
                  sämtliche Ein- und Ausgaben bis zu 30 Tage
                </Ext>{" "}
                auf, nicht nur auffällige.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Menschen können mitlesen.</strong> Markierte Anfragen
                prüfen Mitarbeiter von AWS. Läuft die Anfrage über ein globales
                Profil, findet diese Prüfung{" "}
                <Ext href={SRC.review}>in den USA</Ext> statt.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Anthropic bekommt die Inhalte nicht.</strong> AWS teilt
                Ein- und Ausgaben nicht mit dem Modellanbieter, nur Angaben zum
                Fall wie Konto-ID und Ergebnis der Prüfung.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Vorsicht bei bestehender Freigabe.</strong> Ist{" "}
                <code>aws_review</code> im Konto schon an, etwa für Fable, gilt
                die Speicherung{" "}
                <Ext href={SRC.bedrockClaude}>auch für Opus 5.6</Ext>.
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Die Ausnahme: Null-Speicherung mit Freigabe</Typo.H3>
            <Typo.Paragraph>
              Null-Speicherung (Zero Data Retention) ist möglich, aber nicht
              selbst einschaltbar. AWS prüft jedes Konto und jedes Modell
              einzeln, in Abstimmung mit Anthropic. Wer für das Programm{" "}
              <Ext href={SRC.efs}>Enterprise Frontier Safeguards</Ext>{" "}
              berechtigt ist, kann Opus 5.6 für eigene Zwecke ohne Speicherung
              nutzen. Lassen Sie sich das von AWS für Ihr Konto bestätigen.
              Vorsicht: Wer der Vorschau des Programms auf Bedrock beitritt,
              schaltet die Null-Speicherung ab. Die Daten liegen dann im
              eigenen S3-Bucket oder in einem Speicher von AWS.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Auch mit Freigabe bleibt das zweite Problem: Ein EU-Profil gibt
              es damit trotzdem nicht.
              Anthropic rät allen, die Null-Speicherung brauchen,{" "}
              <Ext href={SRC.bedrockClaude}>bei Opus 5.5 zu bleiben</Ext>, bis
              das Konto bestätigt ist.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="empfehlung">
              Unsere Empfehlung: umsteigen oder warten?
            </Typo.H2>
            <Typo.Paragraph>
              Wer personenbezogene Daten oder Mandantendaten über Bedrock
              verarbeitet und eine EU-Vorgabe hat, bleibt vorerst bei Opus 5.5
              mit EU-Profil. Das ist eine Einordnung, keine Rechtsberatung. Für
              Aufgaben ohne sensible Daten spricht nichts gegen einen Test. Drei
              Schritte lohnen sich jetzt:
            </Typo.Paragraph>
            <Typo.H3>1. Modell und Region festschreiben</Typo.H3>
            <Typo.Paragraph>
              Claude Code bleibt auf Bedrock in der EU laut{" "}
              <Ext href={SRC.changelog}>Changelog 2.1.354</Ext> von sich aus
              bei älteren Modellen, solange ein EU-Profil für 5.6 fehlt.
              Verlassen sollten Sie sich darauf nicht. Geben Sie Modell und
              Präfix fest vor:
            </Typo.Paragraph>
            <CodeBlock language="json" fileName="settings.json (Beispiel)">
              {PIN_CONFIG}
            </CodeBlock>
            <Typo.H3>2. Speichermodus prüfen</Typo.H3>
            <Typo.Paragraph>
              Schauen Sie in jeder genutzten Region nach, welcher Modus gesetzt
              ist. Wer keine Speicherung will, setzt <code>none</code> und
              sperrt Änderungen per Richtlinie. Wie das geht, steht in unserem
              Beitrag zu{" "}
              <Link
                href="/blog/claude-cowork-bedrock-dsgvo"
                className={linkClass}
              >
                Claude Cowork über Bedrock
              </Link>
              .
            </Typo.Paragraph>
            <Typo.H3>3. Eigene Schnittstellen testen</Typo.H3>
            <Typo.Paragraph>
              Den Modellnamen zu tauschen reicht nicht immer. Laut{" "}
              <Ext href={SRC.whatsNew}>Anthropic</Ext> kann Opus 5.6 bei
              strukturierten Ausgaben vom vorgegebenen Schema abweichen, und
              nachträglich geänderte Gesprächsverläufe führen standardmäßig zu
              einem Fehler. Wer Belege oder Bestellungen per Schnittstelle
              verarbeitet, sollte die Fehlerbehandlung vorher anpassen. Die
              Grundlagen dazu erklärt unsere Seite zur{" "}
              <Link href="/managed-claude/claude-api" className={linkClass}>
                Claude API über AWS Bedrock
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="youtube">
              Was Tester auf YouTube berichten
            </Typo.H2>
            <Typo.Paragraph>
              Wir haben vier Videos vom Start ausgewertet. Es sind einzelne
              Eindrücke nach wenigen Stunden bis Wochen, keine Messreihen. Das
              Bild ist trotzdem erstaunlich einheitlich: stark bei 3D und
              Gestaltung, umstritten im Arbeitsalltag.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <Ext href={SRC.ytWorthMaking}>Worth Making</Ext> (deutsch) ließ
                beide Modelle einen V8-Motor als 3D-Modell bauen. Opus 5.6
                lieferte das deutlich detailliertere Ergebnis, für knapp 3
                statt 2,40 US-Dollar nach API-Preisen.
              </Typo.ListItem>
              <Typo.ListItem>
                <Ext href={SRC.ytEvery}>Every</Ext> sieht Opus 5.6 vor Opus 5.5
                und Fable 5.2. Im hauseigenen Test für große Umbauten an
                Software lag GPT-6.3 Astra aber vorne: 92 zu etwa 85 Prozent,
                mit 38 statt 140 Millionen Tokens.
              </Typo.ListItem>
              <Typo.ListItem>
                <Ext href={SRC.ytBerman}>Matthew Berman</Ext> nennt es das
                fähigste und zugleich verwirrendste Modell, das er genutzt hat.
                Es frage ständig nach Erlaubnis, sei langsam und mache Fehler.
                Sein Tipp: eine feste Uhrzeit als Frist nennen.
              </Typo.ListItem>
              <Typo.ListItem>
                <Ext href={SRC.ytHansen}>Niklas Hansen</Ext> (deutsch) verglich
                vier 3D-Aufgaben. Bei einer Schlachtszene gewann Opus 5.6, bei
                einer Fahrt durch Frankfurt klar GPT-6.3 Astra.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Zwei der vier Tester stören sich an den Sperren. Laut{" "}
              <Ext href={SRC.launch}>Anthropic</Ext> sind sie bei Biologie,
              Kryptografie mit Teilen der höheren Mathematik und dem
              Vortraining von Sprachmodellen strenger als bisher. Für
              Cybersicherheit gelten dieselben Filter wie bei Opus 5.5. In den
              Claude-Apps antwortet dann meist ein älteres Modell. Über die API
              kommt eine <Ext href={SRC.whatsNew}>Ablehnung</Ext>, wenn Sie
              kein Ersatzmodell einrichten. Anthropic räumt ein, dass die Filter anfangs auch
              harmlose Anfragen treffen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Was ist der Unterschied zwischen Opus 5.6 und 5.5?",
                  answer:
                    "Opus 5.6 ist bei gleichem Preis in allen von Anthropic veröffentlichten Benchmarks besser, vor allem bei Geschäftsabläufen und räumlichem Verständnis. Dafür verlangt es standardmäßig 30 Tage Datenspeicherung und hat auf Amazon Bedrock noch kein EU-Profil. Opus 5.5 hat ein EU-Profil und keine Aufbewahrungspflicht.",
                },
                {
                  question: "Was kostet Claude Opus 5.6?",
                  answer:
                    "Über die API 4 US-Dollar je Million Eingabe-Tokens und 20 US-Dollar je Million Ausgabe-Tokens, genau wie Opus 5.5. In den Claude-Apps ist es in allen bezahlten Plänen enthalten, im kostenlosen Plan nicht.",
                },
                {
                  question: "Ist Claude Opus 5.6 besser als Fable 5.2?",
                  answer:
                    "In den Benchmarks von Anthropic liegt Opus 5.6 vor Fable 5.2 und kostet die Hälfte. Im unabhängigen Vals Index liegt Fable 5.2 mit 70,35 zu 70,03 Prozent knapp vorne. Anthropic empfiehlt Fable 5.2 weiter für besonders anspruchsvolle, lange Aufgaben.",
                },
                {
                  question: "Kann ich Claude Opus 5.6 nur in der EU nutzen?",
                  answer:
                    "Auf Amazon Bedrock nicht: Ab Frankfurt gibt es nur das globale Profil (Stand 22. Dezember 2026). Google Cloud bietet einen EU-Endpunkt, verlangt ohne genehmigte Null-Speicherung aber eine Datenfreigabe an Anthropic.",
                },
                {
                  question: "Speichert AWS meine Daten bei Opus 5.6?",
                  answer:
                    "Ja, standardmäßig alle Ein- und Ausgaben bis zu 30 Tage. Auffällige Anfragen können Mitarbeiter von AWS prüfen. Ausgenommen sind Konten, die AWS für Null-Speicherung bei diesem Modell freigegeben hat.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Opus 5.6
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Claude mit Verarbeitung in der EU nutzen und wissen,
              welches Modell dafür heute passt? Wir klären mit Ihnen Modell,
              Region und Speichermodus.{" "}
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
          <BlogLayout.NavigationItem idLink="eckdaten">
            Was ist Opus 5.6?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="benchmarks">
            Benchmarks
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="preise">
            Preise
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="eu">
            Verarbeitung in der EU
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="speicherung">
            30 Tage Speicherung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="empfehlung">
            Umsteigen oder warten?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="youtube">
            Stimmen von YouTube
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

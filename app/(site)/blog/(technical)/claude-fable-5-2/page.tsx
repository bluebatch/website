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
  slug: "claude-fable-5-2",
  author: "Max Hänsel",
  date: "2026-12-24",
  image: "/blog/claude-fable-5-2/konzept.png",
  tags: ["ki", "security", "development"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Fable 5.2 läuft auf AWS Bedrock jetzt mit EU-Profil. Was in der EU bleibt, was AWS bis zu 30 Tage speichert, was es kostet und für wen es passt.";

export const metadata: Metadata = {
  title: "Claude Fable 5.2 in der EU nutzen | Bluebatch",
  description,
  openGraph: {
    title: "Claude Fable 5.2 in der EU: Was das neue EU-Profil bringt",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-fable-5-2/konzept.png",
        width: 1200,
        height: 675,
        alt: "Claude Fable 5.2 auf Amazon Bedrock mit EU-Profil: Verarbeitung, Speicherung und Prüfung in der EU, Speicherung bis zu 30 Tage",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-fable-5-2",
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
  projects: `${AWS_DOCS}/projects.html`,
  news: "https://aws.amazon.com/about-aws/whats-new/2026/12/claude-fable-mythos-bedrock-eu/",
  card: `${AWS_DOCS}/model-card-anthropic-claude-fable-5-2.html`,
  card55: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-5.html`,
  card56: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-6.html`,
  geo: `${AWS_DOCS}/geographic-cross-region-inference.html`,
  awsRetention: `${AWS_DOCS}/data-retention.html`,
  abuse: `${AWS_DOCS}/abuse-detection.html`,
  review: `${AWS_DOCS}/automated-review-human-review.html`,
  efs: `${AWS_DOCS}/anthropic-efs-enterprise-data-controls.html`,
  launch: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
  launch56: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
  choosing: `${CLAUDE_DOCS}/about-claude/models/choosing-a-model`,
  pricing: `${CLAUDE_DOCS}/about-claude/pricing`,
  residency: `${CLAUDE_DOCS}/manage-claude/data-residency`,
  bedrockClaude: `${CLAUDE_DOCS}/build-with-claude/claude-on-amazon-bedrock-legacy`,
  foundry: `${CLAUDE_DOCS}/build-with-claude/claude-in-microsoft-foundry`,
  googleCard:
    "https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/fable-5-2",
  stgb: "https://www.gesetze-im-internet.de/stgb/__203.html",
};

const BENCHMARKS = [
  ["FrontierCode 2.0", "Programmieren", "50,2 %", "47,3 %", "57,6 %"],
  ["Terminal-Bench-Science 0.1", "Forschung", "74,6 %", "58,7 %", "79,3 %"],
  ["Harvey LAB 2.0 (Elo)", "Juristische Arbeit", "2132", "2031", "2219"],
  ["AutomationBench 1.5", "Geschäftsabläufe", "45,0 %", "27,0 %", "63,0 %"],
];

const PROFILE_COMMAND = `aws bedrock get-inference-profile \\
  --inference-profile-identifier eu.anthropic.claude-fable-5-2 \\
  --region eu-central-1`;

const PROJECT_COMMAND = `aws bedrock update-project \\
  --project-identifier proj_IHRE_PROJEKT_ID \\
  --data-retention mode=aws_review \\
  --region eu-central-1`;

const CALL_EXAMPLE = `import boto3

client = boto3.client("bedrock-runtime", region_name="eu-central-1")

response = client.converse(
    modelId="eu.anthropic.claude-fable-5-2",
    projectIdentifier="proj_IHRE_PROJEKT_ID",
    messages=[{"role": "user", "content": [{"text": "Ihre Aufgabe"}]}],
)`;

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Fable 5.2 in der EU: Was das neue EU-Profil auf AWS Bedrock
          bringt
        </BlogHero.Headline>

        <GeoSummary>
          Claude Fable 5.2 läuft auf Amazon Bedrock seit dem 23. Dezember 2026
          mit EU-Profil. Anfragen aus Frankfurt bleiben damit in EU-Regionen.
          Die Speicherpflicht gilt weiter: AWS bewahrt alle Ein- und Ausgaben
          bis zu 30 Tage auf und kann auffällige Fälle prüfen. Für vertrauliche
          Mandantendaten bleibt Opus 5.5 die einfachere Wahl.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>7 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-24">24. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-fable-5-2/konzept.png"
          alt="Claude Fable 5.2 auf Amazon Bedrock mit EU-Profil ab Frankfurt: Verarbeitung nur in EU-Regionen, Speicherung aller Ein- und Ausgaben bis zu 30 Tage in der EU, Prüfung auffälliger Anfragen durch AWS in der EU"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Claude Fable 5.2 ist laut Anthropic das{" "}
              <Ext href={SRC.choosing}>
                fähigste Modell, das allen Kunden offensteht
              </Ext>
              . Bisher war es auf AWS für Unternehmen mit EU-Vorgabe schwierig:
              Aus Frankfurt gab es nur das globale Profil. Das hat AWS{" "}
              <Ext href={SRC.news}>am 23. Dezember 2026 geändert</Ext>. Das
              Wichtigste:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Neu:</strong> Mit dem Profil{" "}
                <code>eu.anthropic.claude-fable-5-2</code> rechnet Fable 5.2 nur
                in EU-Regionen, wenn Sie es aus Frankfurt aufrufen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Unverändert:</strong> AWS speichert alle Ein- und
                Ausgaben bis zu 30 Tage. Ohne Ihre Zustimmung dazu läuft das
                Modell nicht.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Weniger bekannt:</strong> Mit dem EU-Profil liegen auch
                die gespeicherten Daten und die Prüfung in der EU.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Preis:</strong> 8 US-Dollar je Million Tokens Eingabe,
                40 US-Dollar Ausgabe, dazu 10 Prozent Aufschlag für das
                EU-Profil.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="eu-profil">Was das EU-Profil genau zusichert</Typo.H2>
            <Typo.Paragraph>
              Ein Inferenzprofil legt fest, in welchen Rechenzentren AWS Ihre
              Anfrage verarbeiten darf. Beim globalen Profil ist das weltweit.
              Beim EU-Profil sind es ab Frankfurt laut{" "}
              <Ext href={SRC.card}>AWS-Modellkarte</Ext> sechs Regionen:
              Frankfurt, Stockholm, Mailand, Spanien, Irland und Paris.
            </Typo.Paragraph>
            <Typo.H3>Nur Frankfurt geht nicht</Typo.H3>
            <Typo.Paragraph>
              Eine Verarbeitung ausschließlich in Frankfurt bietet AWS für Fable
              5.2 nicht an. Wenn Ihr Vertrag „nur Deutschland“ verlangt, reicht
              das EU-Profil also nicht. Verlangt er „nur EU“, passt es.
            </Typo.Paragraph>
            <Typo.H3>Der Ort des Aufrufs zählt mit</Typo.H3>
            <Typo.Paragraph>
              Das Profil heißt EU, lässt sich aber auch aus Zürich und London
              aufrufen. Dann kommt die jeweilige Region als Ziel dazu, und beide
              liegen außerhalb der EU. Rufen Sie das Modell deshalb aus
              Frankfurt oder einer anderen EU-Region auf.
            </Typo.Paragraph>
            <Typo.H3>Nicht verwirren lassen</Typo.H3>
            <Typo.Paragraph>
              In der{" "}
              <Ext href={SRC.bedrockClaude}>Bedrock-Doku von Anthropic</Ext>{" "}
              steht für Fable 5.2 am 24. Dezember 2026 noch, es gebe kein
              EU-Profil. Betreiber des Dienstes ist AWS, maßgeblich sind also
              Modellkarte und Ankündigung von AWS.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="speicherung">
              Die 30 Tage bleiben: Was AWS speichert und wo
            </Typo.H2>
            <Typo.Paragraph>
              Fable 5.2 läuft nur, wenn Sie den Speichermodus{" "}
              <code>aws_review</code> einschalten. Damit erlauben Sie AWS,{" "}
              <Ext href={SRC.review}>alle Ein- und Ausgaben</Ext> aufzubewahren,
              nicht nur auffällige. Die Frist beträgt{" "}
              <Ext href={SRC.abuse}>bis zu 30 Tage</Ext>. Eine automatische
              Prüfung sucht nach Missbrauch, markierte Fälle können Mitarbeiter
              von AWS ansehen. Anthropic erhält Ihre Inhalte nicht, sondern nur
              Angaben zum Fall, etwa Fallnummer, Konto-ID und Ergebnis.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Hier bringt das EU-Profil mehr, als die Ankündigung verrät. Zwei
              Details stehen in der AWS-Doku an anderer Stelle:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Speicherort:</strong> Was AWS zur Missbrauchserkennung
                aufbewahrt, liegt in der{" "}
                <Ext href={SRC.geo}>Region, die gerechnet hat</Ext>. Mit
                EU-Profil ab Frankfurt ist das eine der sechs EU-Regionen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Prüfort:</strong> In der EU verarbeitete Anfragen prüft
                AWS <Ext href={SRC.review}>in der EU</Ext>. Beim globalen Profil
                läuft die Prüfung in den USA.
              </Typo.ListItem>
            </Typo.List>
            <BlogImage
              src="/blog/claude-fable-5-2/vergleich.png"
              alt="Fable 5.2 auf Amazon Bedrock ab Frankfurt im Vergleich: Mit globalem Profil weltweite Verarbeitung und Prüfung in den USA. Mit EU-Profil Verarbeitung, Speicherung und Prüfung in der EU. In beiden Fällen speichert AWS bis zu 30 Tage."
              width={1200}
              height={675}
            />
            <Typo.H3>Geht Fable 5.2 ganz ohne Speicherung?</Typo.H3>
            <Typo.Paragraph>
              Nur mit Freigabe. AWS entscheidet{" "}
              <Ext href={SRC.awsRetention}>je Konto und Modell</Ext>, in
              Abstimmung mit Anthropic. Wer für das Programm Enterprise Frontier
              Safeguards berechtigt ist, kann Fable 5.2{" "}
              <Ext href={SRC.efs}>mindestens bis zum 30. Juni 2027</Ext> für
              eigene interne Zwecke mit Null-Speicherung nutzen. Ansprechpartner
              ist Ihr AWS Account Manager. Wie Null-Speicherung bei den übrigen
              Modellen und Zugängen funktioniert, steht im Beitrag zu{" "}
              <Link
                href="/blog/claude-zero-data-retention"
                className={linkClass}
              >
                Claude Zero Data Retention
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="modelle">
              Fable 5.2, Opus 5.5 oder Opus 5.6: Was passt ab Frankfurt?
            </Typo.H2>
            <Typo.Paragraph>
              Seit dieser Woche ist die Lage auf Bedrock ungewohnt: Das
              Spitzenmodell Fable hat ein EU-Profil, das neuere Opus 5.6 nicht.
              Der Stand vom 24. Dezember 2026:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Modell</DataTable.HeaderCell>
                  <DataTable.HeaderCell>EU-Profil</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Speicherpflicht</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Listenpreis je Million Tokens
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    <Ext href={SRC.card}>Claude Fable 5.2</Ext>
                  </DataTable.Cell>
                  <DataTable.Cell>Ja, seit 23.12.2026</DataTable.Cell>
                  <DataTable.Cell>Ja, bis zu 30 Tage</DataTable.Cell>
                  <DataTable.Cell>8 $ rein, 40 $ raus</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    <Ext href={SRC.card55}>Claude Opus 5.5</Ext>
                  </DataTable.Cell>
                  <DataTable.Cell>Ja</DataTable.Cell>
                  <DataTable.Cell>Nein</DataTable.Cell>
                  <DataTable.Cell>4 $ rein, 20 $ raus</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    <Ext href={SRC.card56}>Claude Opus 5.6</Ext>
                  </DataTable.Cell>
                  <DataTable.Cell>Nein, nur global</DataTable.Cell>
                  <DataTable.Cell>Ja, bis zu 30 Tage</DataTable.Cell>
                  <DataTable.Cell>4 $ rein, 20 $ raus</DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Die Preise sind die{" "}
              <Ext href={SRC.pricing}>Listenpreise von Anthropic</Ext>. Für
              regionale Endpunkte auf Bedrock, also auch für das EU-Profil,
              nennt Anthropic einen Aufschlag von 10 Prozent. Rechnerisch sind
              das bei Fable 5.2 rund 8,80 und 44 US-Dollar. Verbindlich ist die
              Preisliste von AWS.
            </Typo.Paragraph>
            <Typo.H3>Was Fable 5.2 besser kann</Typo.H3>
            <Typo.Paragraph>
              Anthropic empfiehlt Fable 5.2 für{" "}
              <Ext href={SRC.choosing}>
                anspruchsvolles Denken und lange Agentenläufe
              </Ext>
              : Aufgaben über Stunden, mehrstufige Recherche, Analysen bis zum
              fertigen Dokument. Für den Alltag empfiehlt der Hersteller selbst
              zuerst Opus. Die Werte aus der{" "}
              <Ext href={SRC.launch56}>Veröffentlichung zu Opus 5.6</Ext> sind
              Herstellerangaben:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Benchmark</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Fable 5.2</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Opus 5.5</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Opus 5.6</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {BENCHMARKS.map(([name, topic, fable, opus55, opus56]) => (
                  <DataTable.Row key={name}>
                    <DataTable.Cell bold>
                      {name}: {topic}
                    </DataTable.Cell>
                    <DataTable.Cell bold>{fable}</DataTable.Cell>
                    <DataTable.Cell>{opus55}</DataTable.Cell>
                    <DataTable.Cell>{opus56}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Opus 5.6 liegt in allen vier Tests vorne und kostet die Hälfte. Ab
              Frankfurt gibt es dieses Modell aber nur mit weltweiter
              Verarbeitung, mehr dazu im Beitrag zu{" "}
              <Link href="/blog/claude-opus-5-6" className={linkClass}>
                Claude Opus 5.6
              </Link>
              . Wer in der EU bleiben muss, vergleicht also Fable 5.2 mit Opus
              5.5: mehr Leistung, aber zum doppelten Preis und mit Speicherung.
            </Typo.Paragraph>
            <Typo.H3>Unsere Empfehlung</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Mandantendaten und Berufsgeheimnisse:</strong> Opus 5.5
                mit EU-Profil. Das Modell hat keine Speicherpflicht, die 30 Tage
                Aufbewahrung samt Prüfung entfallen also.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Softwareentwicklung, Technik, lange Recherchen:</strong>{" "}
                Fable 5.2 mit EU-Profil testen, wenn Opus 5.5 nicht reicht und
                Ihre Vorgaben 30 Tage Speicherung zulassen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Daten ohne EU-Vorgabe:</strong> Opus 5.6 ansehen. Es ist
                günstiger als Fable und in den Benchmarks oben stärker,
                speichert aber ebenfalls bis zu 30 Tage.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="einrichten">
              Fable 5.2 mit EU-Profil einrichten: 4 Schritte
            </Typo.H2>
            <Typo.H3>1. Zielregionen prüfen</Typo.H3>
            <Typo.Paragraph>
              AWS kann die Regionen eines Profils ändern. Fragen Sie den
              aktuellen Stand direkt ab:
            </Typo.Paragraph>
            <CodeBlock language="bash" fileName="AWS CLI">
              {PROFILE_COMMAND}
            </CodeBlock>
            <Typo.H3>2. Speicherung nur dort erlauben, wo sie passt</Typo.H3>
            <Typo.Paragraph>
              Setzen Sie <code>aws_review</code> möglichst nicht für das ganze
              Konto, sondern{" "}
              <Ext href={SRC.awsRetention}>für ein einzelnes Projekt</Ext>.
              Sonst ist mit derselben Einstellung auch Opus 5.6 freigeschaltet,
              samt Speicherung. Modelle ohne Speicherpflicht wie Opus 5.5 sind
              davon nicht betroffen. Projekte sind am Endpunkt{" "}
              <code>bedrock-runtime</code>{" "}
              <Ext href={SRC.projects}>noch eine Vorschau</Ext>, das Projekt
              legen Sie vorher mit <code>create-project</code> an.
            </Typo.Paragraph>
            <CodeBlock language="bash" fileName="AWS CLI">
              {PROJECT_COMMAND}
            </CodeBlock>
            <Typo.H3>3. Das EU-Profil im Code eintragen</Typo.H3>
            <Typo.Paragraph>
              Entscheidend ist der Anfang der Modell-ID. Mit <code>eu.</code>{" "}
              bleibt die Anfrage in der EU, mit <code>global.</code> nicht. Die
              Beispiele in der AWS-Modellkarte verwenden <code>global.</code>,
              kopieren Sie sie also nicht ungeprüft. Damit die Einstellung aus
              Schritt 2 greift, muss der Aufruf das Projekt mit{" "}
              <code>projectIdentifier</code> nennen.
            </Typo.Paragraph>
            <CodeBlock language="python" fileName="bedrock_fable_eu.py">
              {CALL_EXAMPLE}
            </CodeBlock>
            <Typo.H3>4. Globales Profil sperren</Typo.H3>
            <Typo.Paragraph>
              Erlauben Sie per <Ext href={SRC.geo}>IAM-Richtlinie</Ext> nur das
              EU-Profil, das Modell in den Zielregionen und Ihr Projekt. So kann
              niemand versehentlich auf <code>global.</code> wechseln. Sperrt
              Ihre Organisation ungenutzte Regionen, müssen alle sechs
              Zielregionen erlaubt sein oder das Profil eine Ausnahme bekommen.
            </Typo.Paragraph>
            <Typo.H3>Worauf Sie im Betrieb achten sollten</Typo.H3>
            <Typo.Paragraph>
              Fable 5.2 blockiert riskante Themen der Cybersicherheit und die
              meisten Aufgaben aus der biologischen Forschung. Ihre Anwendung
              bekommt dann{" "}
              <Ext href={SRC.card}>
                eine reguläre Antwort mit <code>stop_reason: refusal</code>
              </Ext>{" "}
              und muss damit umgehen. Stapelverarbeitung gibt es für Fable 5.2
              auf Bedrock nicht.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="andere-wege">
              Fable 5.2 in der EU ohne AWS: der Stand bei den anderen
            </Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                <strong>Claude API von Anthropic:</strong> Zur Wahl stehen für
                die Verarbeitung{" "}
                <Ext href={SRC.residency}>nur USA oder global</Ext>, keine EU.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Google Cloud:</strong> Die{" "}
                <Ext href={SRC.googleCard}>Modellkarte</Ext> nennt einen
                EU-Endpunkt. Auch dort werden Ein- und Ausgaben im Standard bis
                zu 30 Tage gespeichert.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Microsoft Foundry:</strong> Fable 5.2 läuft dort{" "}
                <Ext href={SRC.foundry}>
                  nur auf Infrastruktur von Anthropic
                </Ext>{" "}
                und nur als globale Bereitstellung.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kanzleien">
              Was das für Kanzleien und Berufsgeheimnisträger heißt
            </Typo.H2>
            <Typo.Paragraph>
              Das EU-Profil löst die Frage nach dem Ort, nicht die nach der
              Kenntnisnahme. Nach <Ext href={SRC.stgb}>§ 203 StGB</Ext> dürfen
              Berufsgeheimnisträger Geheimnisse gegenüber mitwirkenden Personen
              nur offenbaren, soweit das für deren Tätigkeit erforderlich ist.
              Bei Fable 5.2 liegen Inhalte bis zu 30 Tage bei AWS, und
              Mitarbeiter von AWS können markierte Fälle lesen. Ob das zu Ihren
              Verträgen und Ihrem Berufsrecht passt, sollten Sie vorher klären.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Einfacher ist ein Modell ohne Speicherpflicht. Dort bewahrt AWS im
              Regelfall keine Inhalte zur Missbrauchserkennung auf. Ausgenommen
              sind Bilder mit Verdacht auf Darstellung von Kindesmissbrauch. Das
              ist eine Einordnung, keine Rechtsberatung.
            </Typo.Paragraph>
            <Typo.H3>Und im Private Claude AI Gateway?</Typo.H3>
            <Typo.Paragraph>
              In unserem Gateway bei AWS in Frankfurt stehen Opus 5.5, Sonnet
              5.5 und Haiku 5.5 zur Wahl. Fable 5.2 gehört derzeit nicht zum
              Angebot. Wie die{" "}
              <Link href="/managed-claude/claude-api" className={linkClass}>
                Claude API über das Gateway
              </Link>{" "}
              funktioniert und welche Verträge dahinterstehen, lesen Sie dort
              und unter{" "}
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
                  question: "Kann ich Claude Fable 5.2 nur in der EU nutzen?",
                  answer:
                    "Ja, auf Amazon Bedrock seit dem 23. Dezember 2026 mit dem Profil eu.anthropic.claude-fable-5-2. Aus Frankfurt aufgerufen, rechnet das Modell in Frankfurt, Stockholm, Mailand, Spanien, Irland oder Paris. Nur in Deutschland geht es nicht.",
                },
                {
                  question: "Speichert AWS meine Daten bei Claude Fable 5.2?",
                  answer:
                    "Ja. AWS bewahrt alle Ein- und Ausgaben bis zu 30 Tage auf, um Missbrauch zu erkennen. Auffällige Fälle können Mitarbeiter von AWS prüfen. Anthropic erhält die Inhalte nicht. Ausgenommen sind Konten, die AWS für Null-Speicherung freigegeben hat.",
                },
                {
                  question: "Was kostet Claude Fable 5.2?",
                  answer:
                    "Der Listenpreis von Anthropic liegt bei 8 US-Dollar je Million Tokens Eingabe und 40 US-Dollar je Million Tokens Ausgabe. Für regionale Endpunkte auf Bedrock, also auch für das EU-Profil, nennt Anthropic 10 Prozent Aufschlag.",
                },
                {
                  question: "Ist Claude Fable 5.2 besser als Opus 5.5?",
                  answer:
                    "In den meisten Benchmarks von Anthropic ja, zum Beispiel mit 50,2 zu 47,3 Prozent beim Programmieren. Es kostet aber doppelt so viel und verlangt auf Bedrock Speicherung. Anthropic empfiehlt es für besonders anspruchsvolle und lange Aufgaben.",
                },
                {
                  question:
                    "Was ist der Unterschied zwischen Fable 5.2 und Mythos 5.2?",
                  answer:
                    "Beide beruhen auf demselben Modell. Fable 5.2 hat zusätzliche Sperren für Cybersicherheit und Biologie und steht allen offen. Mythos 5.2 bekommen nur Organisationen, die Anthropic über seine Prüfprogramme freigegeben hat. Das EU-Profil gibt es auf Bedrock für beide.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Fable 5.2
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Claude mit Verarbeitung in der EU nutzen und wissen,
              welches Modell zu Ihren Daten passt? Wir klären mit Ihnen Modell,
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
          <BlogLayout.NavigationItem idLink="eu-profil">
            Das EU-Profil
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="speicherung">
            30 Tage Speicherung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="modelle">
            Modelle im Vergleich
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="einrichten">
            In 4 Schritten einrichten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="andere-wege">
            Ohne AWS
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

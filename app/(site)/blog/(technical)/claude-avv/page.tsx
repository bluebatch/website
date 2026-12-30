import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { BlogTagId } from "@/lib/blog-tags";
import type { BlogMeta } from "@/lib/meta-custom";
import Link from "next/link";
import Typo from "@/components/ui/typo";
import GeoSummary from "@/components/ui/geo-summary";
import DataTable from "@/components/ui/data-table";
import { FaqContainer } from "@/components/ui/faqs";
import { BlogImage, Separator, BlogLayout, BlogHero } from "@/components/blog";

export const metaCustom: BlogMeta = {
  slug: "claude-avv",
  author: "Max Hänsel",
  date: "2026-12-30",
  image: "/blog/claude-avv/konzept.png",
  tags: ["ki", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude AVV erklärt: für welche Tarife er gilt, wie Sie ihn ablegen, wer als Unterauftragsverarbeiter mitarbeitet und was Kanzleien zusätzlich brauchen.";

export const metadata: Metadata = {
  title: "Claude AVV: Was drinsteht und was fehlt | Bluebatch",
  description,
  openGraph: {
    title: "Claude AVV: Was im Vertrag steht und was Sie noch tun müssen",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-avv/konzept.png",
        width: 1200,
        height: 675,
        alt: "Claude AVV nach Nutzung: Privatkonto ohne AVV, Team, Enterprise und API automatisch mit Anthropic, über Amazon Bedrock mit AWS",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-avv",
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

const PRIVACY = "https://privacy.claude.com/en/articles";
const DOCS_3P = "https://claude.com/docs/third-party/claude-desktop";
const BEDROCK = "https://docs.aws.amazon.com/bedrock/latest/userguide";

const SRC = {
  dpa: "https://www.anthropic.com/legal/data-processing-addendum",
  terms: "https://www.anthropic.com/legal/commercial-terms",
  subs: "https://trust.anthropic.com/subprocessors",
  sign: `${PRIVACY}/7996862-how-do-i-view-and-sign-your-data-processing-addendum-dpa`,
  role: `${PRIVACY}/9267385-does-anthropic-act-as-a-data-processor-or-controller`,
  servers: `${PRIVACY}/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers`,
  storage: `${PRIVACY}/7996866-how-long-do-you-store-my-organization-s-data`,
  training: `${PRIVACY}/7996868-is-my-data-used-for-model-training`,
  code: "https://code.claude.com/docs/en/legal-and-compliance",
  dsk: "https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf",
  dsgvo:
    "https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile",
  art28: "https://dejure.org/gesetze/DSGVO/28.html",
  brao: "https://dejure.org/gesetze/BRAO/43e.html",
  stberg: "https://dejure.org/gesetze/StBerG/62a.html",
  stgb: "https://dejure.org/gesetze/StGB/203.html",
  betrvg: "https://dejure.org/gesetze/BetrVG/87.html",
  awsTerms: "https://aws.amazon.com/service-terms/",
  awsDpa: "https://d1.awsstatic.com/legal/aws-dpa/aws-dpa.pdf",
  awsSubs: "https://aws.amazon.com/compliance/sub-processors/",
  bedrock: `${BEDROCK}/data-protection.html`,
  opus55: `${BEDROCK}/model-card-anthropic-claude-opus-5-5.html`,
  opus56: `${BEDROCK}/model-card-anthropic-claude-opus-5-6.html`,
  overview: `${DOCS_3P}/overview`,
  telemetry: `${DOCS_3P}/telemetry`,
};

const PLANS = [
  ["Free, Pro, Max, Ultra", "Nein", "Es gelten die Bedingungen für Verbraucher"],
  ["Team, Enterprise", "Ja, automatisch", "Anthropic Ireland, Limited"],
  ["Claude API", "Ja, automatisch", "Anthropic Ireland, Limited"],
  ["Claude über Amazon Bedrock", "Ja, aber ein anderer", "AWS"],
  ["Private Claude AI Gateway", "Ja, eigener AV-Vertrag", "Bluebatch"],
];

const CLAUSES = [
  [
    "Weisung",
    "Anthropic verarbeitet Daten nur, um den Dienst zu erbringen, und nach Ihrer dokumentierten Weisung",
    "B.2",
  ],
  [
    "Neue Dienstleister",
    "Mitteilung vorab, Widerspruch binnen 15 Tagen",
    "C.3",
  ],
  [
    "Prüfung",
    "Prüfberichte wie SOC 2 auf Anfrage, eigenes Audit in der Regel auf eigene Kosten und höchstens alle zwölf Monate",
    "F.1 bis F.3",
  ],
  [
    "Datenpanne",
    "Meldung an Sie spätestens 48 Stunden, nachdem Anthropic davon erfährt",
    "G.1",
  ],
  [
    "Vertragsende",
    "Löschung binnen 30 Tagen mit Ausnahmen, Kopie der Daten nur auf Anfrage",
    "H.1",
  ],
  [
    "Drittland",
    "EU-Standardvertragsklauseln, Modul 2 und 3",
    "I.1",
  ],
];

const SUBPROCESSORS = [
  [
    "Cloud und Netz",
    "Google Cloud, Amazon Web Services, Microsoft Azure, Cloudflare",
    "Weltweit",
  ],
  ["Support", "Intercom, Nutun, Boldr", "USA, Südafrika, Kanada"],
  ["Websuche", "Brave Search, TurboPuffer, Parallel Web Systems", "USA"],
  ["Betrugsschutz", "Sift, Arkose Labs, hCaptcha", "USA, hCaptcha weltweit"],
  [
    "Anmeldung, Abrechnung, Nachrichten",
    "WorkOS, Stripe, Twilio, Iterable",
    "USA",
  ],
  ["Fehlerberichte und Sprachausgabe", "Sentry, ElevenLabs", "USA"],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude AVV: Was im Vertrag steht und was Sie noch tun müssen
        </BlogHero.Headline>

        <GeoSummary>
          Den Claude AVV müssen Sie nicht extra unterschreiben. Er heißt bei
          Anthropic Data Processing Addendum und gilt automatisch für Team,
          Enterprise und die API, nicht für Free, Pro, Max und Ultra. Selbst
          prüfen müssen Sie den Speicherort USA, die Unterauftragsverarbeiter
          und die Widerspruchsfrist von 15 Tagen.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>9 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-30">30. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-avv/konzept.png"
          alt="Claude AVV nach Nutzung: Privatkonto ohne AVV, Team, Enterprise und API automatisch mit Anthropic, über Amazon Bedrock mit AWS"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung für Entscheider</Typo.H2>
            <Typo.Paragraph>
              Der Claude AVV, also der Auftragsverarbeitungsvertrag mit
              Anthropic, ist schneller abgeschlossen, als viele denken: Er kommt
              mit dem Geschäftskonto. Die eigentliche Arbeit beginnt danach. Vier
              Punkte sollten Sie kennen:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Das Konto entscheidet.</strong> Team, Enterprise und API
                haben einen AVV, Privatkonten nicht.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Es arbeiten mehr Firmen mit als gedacht.</strong> Auf der
                Liste von Anthropic stehen 22 Unterauftragsverarbeiter, 19 davon
                gelten für Team und Enterprise.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Schweigen heißt Zustimmung.</strong> Gegen neue
                Dienstleister können Sie binnen 15 Tagen widersprechen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Für Kanzleien reicht der AVV allein nicht.</strong> Das
                Berufsrecht verlangt Zusagen, die er nicht enthält.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Dieser Beitrag ordnet ein und ersetzt keine Rechtsberatung. Alle
              Vertragsstellen haben wir am 30. Dezember 2026 im Original gelesen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="tarife">Für welche Tarife gilt der Claude AVV?</Typo.H2>
            <Typo.Paragraph>
              Der AVV ist Teil der{" "}
              <Ext href={SRC.terms}>Commercial Terms von Anthropic</Ext>. Sie
              gelten nur für geschäftliche Angebote. Kunden im Europäischen
              Wirtschaftsraum schließen den Vertrag mit Anthropic Ireland,
              Limited.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Nutzung</DataTable.HeaderCell>
                  <DataTable.HeaderCell>AVV</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Mit wem</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {PLANS.map(([usage, avv, partner]) => (
                  <DataTable.Row key={usage}>
                    <DataTable.Cell bold>{usage}</DataTable.Cell>
                    <DataTable.Cell>{avv}</DataTable.Cell>
                    <DataTable.Cell>{partner}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Bei Team und Enterprise sind Sie der Verantwortliche und Anthropic
              ist{" "}
              <Ext href={SRC.role}>Ihr Auftragsverarbeiter</Ext>. Genau dieses
              Verhältnis verlangt einen Vertrag nach{" "}
              <Ext href={SRC.art28}>Art. 28 DSGVO</Ext>.
            </Typo.Paragraph>
            <Typo.H3>Der blinde Fleck: Privatkonten und Claude Code</Typo.H3>
            <Typo.Paragraph>
              Auch bei Claude Code zählt das Konto, nicht das Programm. Meldet
              sich jemand mit Pro oder Max an, gelten{" "}
              <Ext href={SRC.code}>die Verbraucherbedingungen</Ext>, selbst auf
              dem Firmenrechner. Auch die Datenschutzaufsicht empfiehlt,{" "}
              <Ext href={SRC.dsk}>betriebliche Konten bereitzustellen</Ext>,
              damit Beschäftigte nicht mit privaten Konten arbeiten müssen. Ihr
              Grund: Sonst können Profile einzelner Beschäftigter entstehen. Wie Sie
              Privatkonten auf Dienstrechnern sperren, steht im Beitrag zur{" "}
              <Link
                href="/blog/claude-desktop-geraetepruefung"
                className={linkClass}
              >
                Geräteprüfung in Claude Desktop
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="abschliessen">
              Claude AVV abschließen und ablegen: vier Schritte
            </Typo.H2>
            <Typo.H3>1. Geschäftskonto anlegen</Typo.H3>
            <Typo.Paragraph>
              Wer die Commercial Terms annimmt,{" "}
              <Ext href={SRC.sign}>nimmt auch den AVV an</Ext>. Ein eigenes
              Formular gibt es dafür nicht. Notieren Sie Datum, Konto und die
              Person, die zugestimmt hat.
            </Typo.Paragraph>
            <Typo.H3>2. Fassung sichern</Typo.H3>
            <Typo.Paragraph>
              Laden Sie den{" "}
              <Ext href={SRC.dpa}>AVV von Anthropic</Ext> als PDF herunter.
              Aktuell gilt die Fassung vom 24. Februar 2025. Anthropic darf ihn
              anpassen, wenn sich das Datenschutzrecht ändert. Ohne eigene Kopie
              wissen Sie später nicht, was bei Vertragsschluss galt.
            </Typo.Paragraph>
            <Typo.H3>3. Liste der Dienstleister ablegen</Typo.H3>
            <Typo.Paragraph>
              Speichern Sie die{" "}
              <Ext href={SRC.subs}>Liste der Unterauftragsverarbeiter</Ext> mit
              dem Tagesdatum. Die Seite selbst zeigt keinen Stand an.
            </Typo.Paragraph>
            <Typo.H3>4. Änderungen abonnieren</Typo.H3>
            <Typo.Paragraph>
              Auf derselben Seite gibt es den Knopf „Subscribe to updates“.
              Tragen Sie ein Postfach ein, das auch im Urlaub jemand liest. Warum
              das wichtig ist, zeigt die Frist weiter unten.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="inhalt">Was im AVV von Anthropic steht</Typo.H2>
            <Typo.Paragraph>
              Der Vertrag ist auf Englisch. Diese sechs Regelungen brauchen Sie
              für Ihre Akte, mit der Fundstelle im{" "}
              <Ext href={SRC.dpa}>Original</Ext>:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Thema</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Regelung</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Stelle</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {CLAUSES.map(([topic, rule, clause]) => (
                  <DataTable.Row key={topic}>
                    <DataTable.Cell bold>{topic}</DataTable.Cell>
                    <DataTable.Cell>{rule}</DataTable.Cell>
                    <DataTable.Cell>{clause}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.H3>Vier Stellen, die man leicht überliest</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Gesundheitsdaten und Ähnliches:</strong> Bei besonderen
                Kategorien personenbezogener Daten steht im Anhang des AVV „None“,
                also keine. Wollen Sie solche Daten verarbeiten, klären Sie das
                vorher mit Ihrem Datenschutzbeauftragten und mit Anthropic.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Speicherort:</strong> Anthropic kann Anfragen in den USA,
                Europa, Asien und Australien verarbeiten.{" "}
                <Ext href={SRC.servers}>Gespeichert wird in den USA</Ext>. Der
                Vertragspartner in Irland ändert daran nichts.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Speicherdauer:</strong> In Team und Enterprise bleiben
                Chats, bis Sie sie löschen, danach verschwinden sie binnen 30
                Tagen. Bei der API löscht Anthropic Ein- und Ausgaben in der Regel
                automatisch binnen 30 Tagen. Verstößt ein
                Chat laut den Prüfsystemen gegen die Nutzungsregeln, bewahrt
                Anthropic ihn{" "}
                <Ext href={SRC.storage}>bis zu zwei Jahre auf</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Training:</strong> Das Verbot steht in den{" "}
                <Ext href={SRC.terms}>Commercial Terms</Ext>, nicht im AVV. Ausnahmen
                gelten, wenn Sie Daten selbst freigeben, etwa über ein
                Partnerprogramm, einen Fehlerbericht oder eine Bewertung. Wer eine
                Antwort mit Daumen hoch oder runter bewertet, gibt den ganzen Chat
                frei. Er wird bis zu fünf Jahre
                gespeichert und kann ins Training gehen. Inhaber eines Team- oder
                Enterprise-Kontos können{" "}
                <Ext href={SRC.training}>diese Bewertung abschalten</Ext>.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Auf die übliche Speicherung verzichtet Anthropic nur nach Freigabe
              und nur bei der API und bei Claude Code in Enterprise, nicht bei
              Chats in Team und Enterprise. Details erklärt der Beitrag{" "}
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
            <Typo.H2 id="unterauftragsverarbeiter">
              Unterauftragsverarbeiter: Wer verarbeitet bei Claude mit?
            </Typo.H2>
            <Typo.Paragraph>
              Mit einem Vertrag bei Anthropic holen Sie sich nicht einen
              Dienstleister, sondern eine Kette. Von den 22 Einträgen auf der{" "}
              <Ext href={SRC.subs}>Liste</Ext> betreffen drei nur Privatkonten
              oder US-Behörden. Die übrigen 19 haben wir nach Zweck sortiert:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Zweck</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Dienste</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Land laut Liste</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {SUBPROCESSORS.map(([purpose, services, country]) => (
                  <DataTable.Row key={purpose}>
                    <DataTable.Cell bold>{purpose}</DataTable.Cell>
                    <DataTable.Cell>{services}</DataTable.Cell>
                    <DataTable.Cell>{country}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Ein Eintrag heißt nicht, dass der Dienst Ihre Chats liest. Ein
              Abrechnungsdienst braucht andere Daten als ein Rechenzentrum.
              Welche Daten wohin fließen, sagt die Liste aber nicht. Fragen Sie
              bei Support, Websuche und Betrugsschutz nach, bevor Sie sensible
              Daten freigeben.
            </Typo.Paragraph>
            <Typo.H3>Die 15-Tage-Frist und was sie wert ist</Typo.H3>
            <Typo.Paragraph>
              Die DSGVO verlangt, dass Sie von neuen Unterauftragsverarbeitern
              erfahren und{" "}
              <Ext href={SRC.art28}>Einspruch erheben können</Ext>. Anthropic
              setzt das in Abschnitt C.3 des{" "}
              <Ext href={SRC.dpa}>AVV</Ext> so um: Sie widersprechen schriftlich
              binnen 15 Tagen nach der Mitteilung und nennen einen
              nachvollziehbaren Grund aus Datenschutz oder Datensicherheit.
              Danach suchen beide Seiten eine Lösung. Ein Recht, den neuen Dienst
              einfach abzulehnen, nennt der Abschnitt nicht.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Praktisch heißt das: Legen Sie vorher fest, wer die Mitteilung
              prüft und wer entscheidet. Zwei Wochen sind kurz, wenn die E-Mail
              im falschen Postfach liegt.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bedrock">
              Welcher AVV gilt, wenn Claude über Amazon Bedrock läuft?
            </Typo.H2>
            <Typo.Paragraph>
              Dann gilt nicht der AVV von Anthropic.{" "}
              <Ext href={SRC.sign}>Es zählen die Bedingungen der Plattform</Ext>,
              über die Sie Claude nutzen. Bei Bedrock ist das AWS, bei Google
              Cloud ist es Google, wenn Google den Dienst selbst betreibt. Auch der{" "}
              <Ext href={SRC.awsTerms}>AVV von AWS</Ext> ist automatisch Teil der
              Vertragsbedingungen.
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-avv/kette.png"
              alt="Zwei Vertragsketten im Vergleich: direkt bei Anthropic mit 19 Unterauftragsverarbeitern und 15 Tagen Widerspruchsfrist, über Amazon Bedrock mit AWS, eigener Liste und 30 Tagen Vorlauf"
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              Damit ändert sich die Kette der Beteiligten:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Anthropic ist nicht Teil der Kette.</strong> Laut AWS haben
                Modellanbieter{" "}
                <Ext href={SRC.bedrock}>
                  keinen Zugriff auf Prompts und Antworten
                </Ext>
                . Anthropic steht auch nicht auf der{" "}
                <Ext href={SRC.awsSubs}>
                  Liste der Unterauftragsverarbeiter von AWS
                </Ext>
                .
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Mehr Vorlauf.</strong> AWS aktualisiert diese Liste
                mindestens 30 Tage, bevor ein neuer Dienst startet. Auch hier ist
                Ihr Widerspruch begrenzt: Sie können{" "}
                <Ext href={SRC.awsDpa}>
                  kündigen, den Dienst nicht mehr nutzen oder die Region wechseln
                </Ext>
                .
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Verarbeitung in der EU ist möglich.</strong> Sie hängt vom
                Modell ab. Für <Ext href={SRC.opus55}>Claude Opus 5.5</Ext> gibt
                es ein EU-Profil, das Anfragen auf mehrere EU-Regionen verteilt.{" "}
                <Ext href={SRC.opus56}>Claude Opus 5.6</Ext> läuft ab Frankfurt
                dagegen nur über das globale Profil, also ohne EU-Zusage.
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Drei Grenzen, die Sie kennen sollten</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Manche Modelle speichern.</strong> Bei{" "}
                <Ext href={SRC.opus56}>Claude Opus 5.6</Ext> bewahrt AWS Ein- und
                Ausgaben bis zu 30 Tage auf, um Missbrauch zu erkennen. Markierte
                Inhalte kann ein Mensch prüfen. Ausgenommen sind Konten, die für
                Zero Data Retention freigegeben sind.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Der Name täuscht.</strong> Die „Claude Platform on AWS“,
                Claude in Microsoft Foundry und die von Anthropic betriebene
                Variante auf Google Cloud sind etwas anderes. Dort{" "}
                <Ext href={SRC.overview}>
                  verarbeitet weiterhin Anthropic die Inhalte
                </Ext>
                .
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Die App meldet sich trotzdem.</strong> Claude Desktop
                sendet ab Werk Absturzberichte und Nutzungsstatistik an Anthropic,
                laut Dokumentation ohne Prompts und Antworten. Beides{" "}
                <Ext href={SRC.telemetry}>lässt sich abschalten</Ext>.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kanzleien">
              Reicht der Claude AVV für Kanzleien und Steuerberater?
            </Typo.H2>
            <Typo.Paragraph>
              Allein nicht. Der AVV regelt den Datenschutz. Das Berufsgeheimnis
              ist ein zweites Thema mit eigenen Vorgaben. Für Anwälte stehen sie
              in <Ext href={SRC.brao}>§ 43e BRAO</Ext>, für Steuerberater fast
              wortgleich in <Ext href={SRC.stberg}>§ 62a StBerG</Ext>. Der Vertrag
              mit dem Dienstleister braucht Textform und muss drei Dinge regeln:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Der Dienstleister wird zur Verschwiegenheit verpflichtet und über
                die strafrechtlichen Folgen belehrt.
              </Typo.ListItem>
              <Typo.ListItem>
                Er verschafft sich nur so weit Kenntnis von Geheimnissen, wie es
                für den Vertrag nötig ist.
              </Typo.ListItem>
              <Typo.ListItem>
                Es steht fest, ob er weitere Personen heranziehen darf. Auch sie
                muss er in Textform zur Verschwiegenheit verpflichten.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Im AVV von Anthropic haben wir eine Pflicht zur Vertraulichkeit
              gefunden, aber keine solche Belehrung. Dazu kommt der Ort: Werden
              Leistungen im Ausland erbracht, muss der Schutz der Geheimnisse dort
              vergleichbar sein, es sei denn, ihr Schutz gebietet das nicht.
              Dient die Leistung unmittelbar einem einzelnen Mandat, muss der
              Mandant einwilligen (§ 43e Abs. 5
              BRAO, § 62a Abs. 5 StBerG).
              Offenbart ein Dienstleister unbefugt ein Geheimnis und wurde er
              nicht zur Geheimhaltung verpflichtet, kann das nach{" "}
              <Ext href={SRC.stgb}>§ 203 Abs. 4 StGB</Ext> auch für den
              Berufsträger strafbar sein.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Fragen Sie Anthropic also nach einer Zusatzvereinbarung, bevor
              Mandantendaten in Claude landen. Mehr zum Berufsrecht lesen Sie unter{" "}
              <Link
                href="/branchen/anwaelte/ki-anwaltskanzlei-43e-brao"
                className={linkClass}
              >
                KI in der Anwaltskanzlei nach § 43e BRAO
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="checkliste">
              Checkliste: Was nach dem AVV noch zu tun ist
            </Typo.H2>
            <Typo.Paragraph>
              Der Vertrag ist ein Baustein. Die Artikel zur DSGVO finden Sie im{" "}
              <Ext href={SRC.dsgvo}>Gesetzestext beim BfDI</Ext>.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Verarbeitungsverzeichnis ergänzen:</strong> Claude mit
                Zweck, Empfängern und Übermittlung in Drittländer eintragen (Art.
                30 DSGVO).
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Übermittlung in die USA prüfen:</strong> Anthropic sagt im
                AVV zu, die nötigen Informationen auf Anfrage zu liefern (I.4).
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Folgenabschätzung klären:</strong> Bei voraussichtlich
                hohem Risiko ist sie Pflicht (Art. 35 DSGVO). Auch dabei hilft
                Anthropic laut AVV (B.6).
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Betriebsrat einbinden:</strong> Er bestimmt mit, wenn eine
                Technik dazu bestimmt ist, Verhalten oder Leistung zu überwachen (
                <Ext href={SRC.betrvg}>§ 87 Abs. 1 Nr. 6 BetrVG</Ext>). Prüfen
                Sie das bei Nutzungsberichten je Person.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Regeln für Eingaben festlegen:</strong> Schreiben Sie auf
                einer Seite auf, welche Daten in Claude dürfen und welche nicht.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Privatkonten ablösen:</strong> Ohne Geschäftskonto gibt es
                keinen AVV, egal wie gut die Regeln sind.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Wie Sie Rollen, Freigaben und Datenregeln in Claude festlegen, zeigt
              unsere Seite{" "}
              <Link
                href="/managed-claude/governance-compliance"
                className={linkClass}
              >
                Governance und Compliance
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bluebatch">
              Ein AV-Vertrag, der zum Berufsgeheimnis passt
            </Typo.H2>
            <Typo.Paragraph>
              Wir betreiben Claude für Kanzleien und Mittelstand über Amazon
              Bedrock. Das Private Claude AI Gateway steht in Frankfurt, die
              Modellaufrufe bleiben in der EU. Den AV-Vertrag schließen Sie mit
              uns, mit benannten Unterauftragnehmern: AWS für den Betrieb,
              Clerk für die Anmeldung und Brave für die optionale
              Websuche. Clerk und Brave sind Anbieter aus den USA und sehen keine
              Chats, sondern Anmeldedaten beziehungsweise Suchbegriffe.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Dazu kommt eine Geheimhaltungserklärung nach § 203 StGB. Die
              Einrichtung kostet einmalig 1.500 Euro, eine Lizenz pro Kopf gibt es
              nicht, und nach einer Woche sind Sie startklar. Was wohin fließt,
              steht vollständig unter{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude Datenschutz
              </Link>
              . Arbeitet Ihr Team mit nicht vertraulichen Daten, kann ein Team- oder
              Enterprise-Vertrag direkt bei Anthropic genügen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zum Claude AVV"
              faqs={[
                {
                  question: "Was ist der Anthropic AVV-Vertrag?",
                  answer:
                    "Er ist der Auftragsverarbeitungsvertrag nach Art. 28 DSGVO zwischen Ihnen und Anthropic. Auf Englisch heißt er Data Processing Addendum, kurz DPA. Er regelt Weisungen, Sicherheit, Unterauftragsverarbeiter, Löschung und die Übermittlung in Drittländer.",
                },
                {
                  question:
                    "Muss ein Auftragsverarbeitungsvertrag unterschrieben werden?",
                  answer:
                    "Nicht zwingend auf Papier. Art. 28 Abs. 9 DSGVO verlangt Schriftform, lässt aber ein elektronisches Format zu. Beim Claude AVV genügt laut Anthropic, dass Sie die Commercial Terms annehmen.",
                },
                {
                  question: "Gilt der AVV auch für Claude Pro und Max?",
                  answer:
                    "Nein. Free, Pro, Max und Ultra laufen über die Bedingungen für Verbraucher. Der AVV gehört nur zu den Commercial Terms, also zu Team, Enterprise und API.",
                },
                {
                  question: "Ist Claude mit AVV DSGVO-konform?",
                  answer:
                    "Der AVV ist eine Voraussetzung, aber kein Freibrief. Ob Ihre Nutzung passt, hängt von Daten, Zweck, Rechtsgrundlage, Speicherort und Ihren internen Regeln ab. Das bewertet Ihr Datenschutzbeauftragter im Einzelfall.",
                },
                {
                  question: "Wann brauche ich einen Auftragsverarbeitungsvertrag?",
                  answer:
                    "Immer dann, wenn ein Dienstleister personenbezogene Daten in Ihrem Auftrag und nach Ihrer Weisung verarbeitet. Bei Claude ist das der Fall, sobald Namen, E-Mails oder Kundendaten in Prompts oder Dateien stehen.",
                },
              ]}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen wissen, welcher Vertragsweg zu Ihren Daten passt? Wir
              gehen Ihre Anwendungsfälle mit Ihnen durch und zeigen die Unterlagen.{" "}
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
          <BlogLayout.NavigationItem idLink="tarife">
            Tarife mit AVV
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="abschliessen">
            Abschließen und ablegen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="inhalt">
            Was drinsteht
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="unterauftragsverarbeiter">
            Unterauftragsverarbeiter
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bedrock">
            AVV über Bedrock
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kanzleien">
            Kanzleien
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="checkliste">
            Checkliste
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bluebatch">
            AV-Vertrag mit Bluebatch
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

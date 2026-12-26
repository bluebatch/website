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
  slug: "claude-in-copilot",
  author: "Max Hänsel",
  date: "2026-12-26",
  image: "/blog/claude-in-copilot/konzept.png",
  tags: ["ki", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude in Copilot ist seit 9. Dezember 2026 in vielen Firmen automatisch an. Was in der EU bleibt, was nicht und welche Einstellungen Sie jetzt prüfen.";

export const metadata: Metadata = {
  title: "Claude in Copilot: Was in der EU gilt | Bluebatch",
  description,
  openGraph: {
    title: "Claude in Copilot: Was seit dem 9. Dezember in der EU gilt",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-in-copilot/konzept.png",
        width: 1200,
        height: 675,
        alt: "Claude in Microsoft Copilot: Opus 5.5 und Sonnet 5.5 mit EU-Zusage, Sonnet 5.6 und Opus 5.6 ohne",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-in-copilot",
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

const MS_COPILOT = "https://learn.microsoft.com/en-us/copilot";
const MS_EUDB = "https://learn.microsoft.com/en-us/privacy/eudb";
const AWS_DOCS = "https://docs.aws.amazon.com/bedrock/latest/userguide";

const SRC = {
  claude: `${MS_COPILOT}/implement/connect-to-ai-subprocessor`,
  apps: `${MS_COPILOT}/implement/copilot-anthropic-apps`,
  message: "https://mc.merill.net/message/MC1546438",
  groups: `${MS_COPILOT}/implement/copilot-ai-provider-user-sec-group-access`,
  flex: `${MS_COPILOT}/manage/copilot-flex-routing`,
  privacy: `${MS_COPILOT}/plan/microsoft-365-copilot-privacy`,
  web: "https://learn.microsoft.com/en-us/microsoft-365-copilot/manage-public-web-access",
  eudb: `${MS_EUDB}/eu-data-boundary-learn`,
  transfers: `${MS_EUDB}/eu-data-boundary-ongoing-partial-transfers`,
  launch56:
    "https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-anthropics-claude-opus-5-6-and-claude-sonnet-5-6-in-microsoft-co/4584239",
  card55: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-5.html`,
  card56: `${AWS_DOCS}/model-card-anthropic-claude-opus-5-6.html`,
  stgb: "https://www.gesetze-im-internet.de/stgb/__203.html",
  betrvg: "https://www.gesetze-im-internet.de/betrvg/__87.html",
  gdpr:
    "https://www.bfdi.bund.de/SharedDocs/Downloads/DE/Broschueren/INFO1.pdf?__blob=publicationFile",
};

const STARTING_POINTS = [
  ["Nie etwas ausgewählt", "An, für alle Benutzer", "Nur Modelle mit EU-Zusage"],
  [
    "Claude schon freigegeben",
    "An, Benutzer und Gruppen wie bisher",
    "Innerhalb und außerhalb der EU",
  ],
  [
    "Nur in den Microsoft-365-Apps erlaubt",
    "An, für alle Benutzer",
    "Innerhalb und außerhalb der EU",
  ],
  ["Claude gesperrt", "Bleibt aus", "Entfällt"],
];

const MODELS = [
  ["Claude Opus 5.5", "Ja", "Microsoft", "Nein"],
  ["Claude Sonnet 5.5", "Ja", "Microsoft", "Nein"],
  ["Claude Sonnet 5.6", "Nein", "Microsoft", "Nein"],
  [
    "Claude Opus 5.6, berechtigte Organisationen",
    "Nein",
    "Microsoft",
    "Nein",
  ],
  [
    "Claude Opus 5.6, alle anderen",
    "Nein",
    "Anthropic",
    "Ja, meist bis zu 30 Tage",
  ],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude in Copilot: Was seit dem 9. Dezember in der EU gilt
        </BlogHero.Headline>

        <GeoSummary>
          Claude in Copilot kann seit dem 9. Dezember 2026 innerhalb der
          EU-Datengrenze von Microsoft laufen, aber nur mit Opus 5.5 und Sonnet
          5.5. Viele Unternehmen haben Claude seitdem automatisch an. Wer
          innerhalb dieser Grenze bleiben will, wählt die EU-Modelle, schaltet Flex
          Routing aus und lässt Modelle mit Datenspeicherung gesperrt.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>7 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-26">26. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-in-copilot/konzept.png"
          alt="Claude-Modelle in Microsoft Copilot: Opus 5.5 und Sonnet 5.5 laufen mit EU-Zusage, Sonnet 5.6 ohne EU-Zusage zu Microsoft-Bedingungen, Opus 5.6 ohne EU-Zusage und für viele Organisationen nur mit Speicherung bei Anthropic"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung für Entscheider</Typo.H2>
            <Typo.Paragraph>
              Claude in Copilot war für viele Firmen in Europa bisher kein
              Thema: Microsoft hatte die Modelle von Anthropic in der EU ab Werk
              ausgeschaltet. Das hat sich am{" "}
              <Ext href={SRC.message}>9. Dezember 2026</Ext> umgekehrt. Das
              Wichtigste:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Vielleicht schon an:</strong> Wer nie eine Auswahl
                getroffen hat, hat Claude jetzt für alle Benutzer
                freigeschaltet.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>EU ja, aber nicht für jedes Modell:</strong> Die Zusage
                gilt für Opus 5.5 und Sonnet 5.5. Die neueren Modelle Opus 5.6
                und Sonnet 5.6 sind nicht dabei.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Frühe Nutzer müssen handeln:</strong> Wer Claude schon
                vorher freigegeben hatte, steht auf Verarbeitung innerhalb und
                außerhalb der EU.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Drei Einstellungen entscheiden:</strong> Ort der
                Modelle, Flex Routing und Modelle mit Datenspeicherung.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="automatisch-an">
              Ist Claude in Copilot bei Ihnen schon an?
            </Typo.H2>
            <Typo.Paragraph>
              Das hängt davon ab, was Ihre IT vor dem 9. Dezember eingestellt
              hatte. Microsoft beschreibt die Umstellung in der{" "}
              <Ext href={SRC.apps}>Dokumentation</Ext> und in der{" "}
              <Ext href={SRC.message}>Nachricht MC1546438 an Administratoren</Ext>
              , hier verlinkt über ein öffentliches Archiv:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Stand vorher</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Claude heute</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Verarbeitung</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {STARTING_POINTS.map(([before, now, location]) => (
                  <DataTable.Row key={before}>
                    <DataTable.Cell bold>{before}</DataTable.Cell>
                    <DataTable.Cell>{now}</DataTable.Cell>
                    <DataTable.Cell>{location}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Daraus folgen zwei Überraschungen. Wer bewusst nichts angeklickt
              hat, um Claude auszulassen, hat es jetzt an. Und wer sich früh für
              Claude entschieden hat, bekommt die EU-Verarbeitung nicht von
              selbst, sondern muss sie auswählen.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Betroffen ist mehr als der Chat. Claude steckt laut{" "}
              <Ext href={SRC.claude}>Microsoft</Ext> auch in Researcher, Copilot
              Studio, der Power Platform und in Copilot in den
              Microsoft-365-Apps.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="modelle">
              Welche Claude-Modelle bleiben in der EU?
            </Typo.H2>
            <Typo.Paragraph>
              Die EU-Datengrenze (EU Data Boundary) ist die Zusage von
              Microsoft, Kundendaten{" "}
              <Ext href={SRC.eudb}>in der EU und den EFTA-Staaten</Ext> zu
              speichern und zu verarbeiten, also auch in der Schweiz, Norwegen,
              Island und Liechtenstein. Für Claude gilt sie bisher{" "}
              <Ext href={SRC.claude}>nur für zwei Modelle</Ext>. Der Stand der
              Microsoft-Dokumentation vom 23. Dezember 2026:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Modell</DataTable.HeaderCell>
                  <DataTable.HeaderCell>EU-Zusage</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Bedingungen von</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Inhalte bei Anthropic gespeichert
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {MODELS.map(([model, eu, terms, retention]) => (
                  <DataTable.Row key={model}>
                    <DataTable.Cell bold>{model}</DataTable.Cell>
                    <DataTable.Cell>{eu}</DataTable.Cell>
                    <DataTable.Cell>{terms}</DataTable.Cell>
                    <DataTable.Cell>{retention}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Bei den ersten vier Zeilen arbeitet Anthropic als
              Unterauftragsverarbeiter von Microsoft. Es gelten also die
              Produktbedingungen und der Auftragsverarbeitungsvertrag von
              Microsoft. Einen eigenen Vertrag mit Anthropic brauchen Sie dafür
              nicht. Eingaben und Antworten verwendet Microsoft laut eigener
              Angabe <Ext href={SRC.privacy}>nicht zum Training</Ext> der
              Basismodelle, speichert sie aber als Copilot-Verlauf in Ihrer
              Microsoft-365-Umgebung.
            </Typo.Paragraph>
            <Typo.H3>Sonderfall Opus 5.6</Typo.H3>
            <Typo.Paragraph>
              Seit dem 22. Dezember verteilt Microsoft{" "}
              <Ext href={SRC.launch56}>Opus 5.6 und Sonnet 5.6</Ext> in Copilot.
              Opus 5.6 läuft nur bei „berechtigten“ Organisationen zu den
              Bedingungen von Microsoft. Wer das ist, sagt die Dokumentation
              nicht. Fragen Sie Ihren Ansprechpartner bei Microsoft.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Alle anderen müssen das Modell eigens freigeben. Dann gelten die
              Verträge von Anthropic, und Anthropic speichert{" "}
              <Ext href={SRC.claude}>
                die meisten Ein- und Ausgaben bis zu 30 Tage
              </Ext>
              , bei möglichen Verstößen gegen die Nutzungsregeln bis zu zwei
              Jahre. Was das neue Modell kann und wo es sonst läuft, steht im
              Beitrag zu{" "}
              <Link href="/blog/claude-opus-5-6" className={linkClass}>
                Claude Opus 5.6
              </Link>
              . Für die Fable-Modelle von Anthropic gelten in Copilot dieselben
              Regeln.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="einstellungen">
              Drei Einstellungen, die Ihre IT jetzt prüfen sollte
            </Typo.H2>
            <Typo.Paragraph>
              Alle drei liegen im Microsoft 365 Admin Center unter{" "}
              <strong>Copilot &gt; Settings &gt; View all</strong>. Nötig ist
              die Rolle AI Administrator, für Claude reicht auch Global
              Administrator. Wir nennen die englischen Bezeichnungen, in der
              deutschen Oberfläche können sie abweichen.
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-in-copilot/einstellungen.png"
              alt="Drei Einstellungen für Claude in Copilot mit Verarbeitung in der EU: Models hosted within the EU wählen, Flex Routing nicht erlauben, Anthropic models with Data Retention ausgeschaltet lassen"
              width={1200}
              height={675}
            />
            <Typo.H3>1. Ort der Modelle: „Models hosted within the EU“</Typo.H3>
            <Typo.Paragraph>
              Öffnen Sie{" "}
              <strong>AI providers operating as Microsoft subprocessors</strong>{" "}
              und dort Anthropic. Mit <strong>Models hosted within the EU</strong>{" "}
              sehen Ihre Mitarbeiter{" "}
              <Ext href={SRC.claude}>nur noch Opus 5.5 und Sonnet 5.5</Ext>. An
              derselben Stelle legen Sie fest, wer Claude nutzen darf: alle,
              einzelne Benutzer und Gruppen oder niemand.
            </Typo.Paragraph>
            <Typo.H3>2. Flex Routing: „Do not allow flex routing“</Typo.H3>
            <Typo.Paragraph>
              Diese Einstellung wird leicht übersehen. Ist Flex Routing erlaubt,
              darf Microsoft bei Lastspitzen{" "}
              <Ext href={SRC.flex}>in den USA, Kanada oder Australien</Ext>{" "}
              rechnen, auch wenn Sie die EU-Modelle gewählt haben. Bei
              Umgebungen, die nach dem 25. März 2026 angelegt wurden, ist es ab
              Werk an. Bei älteren empfiehlt Microsoft, den Stand zu prüfen.
              Sperren Sie es hier, ist es auch für Copilot Studio und die Power
              Platform aus.
            </Typo.Paragraph>
            <Typo.H3>
              3. Modelle mit Speicherung: „Anthropic models with Data Retention“
            </Typo.H3>
            <Typo.Paragraph>
              Diese Freigabe ist <Ext href={SRC.claude}>ab Werk aus</Ext>. Lassen
              Sie sie aus, solange Datenschutz und Geschäftsführung nicht
              zugestimmt haben. Mit der Freigabe verlassen die Daten den Vertrag
              mit Microsoft. Sinnvoll ist sie höchstens für einzelne Gruppen mit
              unkritischen Daten.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="grenzen">
              Was die EU-Zusage nicht abdeckt
            </Typo.H2>
            <Typo.Paragraph>
              Auch mit den richtigen Einstellungen bleiben Lücken, die Sie
              kennen sollten:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Nur Deutschland geht nicht:</strong> Zusagen für die
                Verarbeitung in einem einzelnen Land{" "}
                <Ext href={SRC.claude}>gelten für Claude nicht</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Technische Kennungen:</strong> Anthropic darf
                pseudonymisierte Benutzer- oder Sitzungskennungen{" "}
                <Ext href={SRC.transfers}>
                  außerhalb der EU-Datengrenze speichern
                </Ext>
                , etwa zur Fehlersuche. Eingaben und Antworten gehören laut
                Microsoft nicht dazu, sofern die Produktdokumentation nichts
                anderes sagt.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Websuche:</strong> Sucht Copilot im Web, gehen
                Suchbegriffe an Bing. Für diese Anfragen gelten{" "}
                <Ext href={SRC.web}>
                  weder der Auftragsverarbeitungsvertrag noch die EU-Datengrenze
                </Ext>
                . Das betrifft Copilot insgesamt, nicht nur Claude.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Multi-Geo:</strong> Wer diese Zusatzfunktion gekauft
                oder genutzt hat, fällt{" "}
                <Ext href={SRC.flex}>
                  nicht unter die EU-Datengrenze für Microsoft 365
                </Ext>
                .
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="entscheiden">
              Was Sie als Unternehmen entscheiden sollten
            </Typo.H2>
            <Typo.Paragraph>
              Die Einstellungen sind schnell geprüft. Wichtiger ist, dass jemand
              die Entscheidung trifft und festhält. Diese fünf Fragen gehören
              auf den Tisch von Geschäftsführung, IT und Datenschutz:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Wer darf Claude nutzen?</strong> Eine Pilotgruppe ist
                oft der bessere Start als alle Benutzer. Die Freigabe gilt{" "}
                <Ext href={SRC.groups}>je Anbieter, nicht je Modell</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Welche Daten sind erlaubt?</strong> Legen Sie fest, was
                in Copilot gehört und was nicht, zum Beispiel Personalakten oder
                Mandantendaten.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Ist Claude dokumentiert?</strong> Mit Anthropic kommt
                ein weiterer Dienstleister in die Kette. Prüfen Sie Ihr
                Verzeichnis von Verarbeitungstätigkeiten (
                <Ext href={SRC.gdpr}>Art. 30 DSGVO</Ext>) und ob eine
                Datenschutz-Folgenabschätzung (Art. 35 DSGVO) nötig oder zu
                ergänzen ist.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Ist der Betriebsrat eingebunden?</strong> Er bestimmt
                bei technischen Einrichtungen mit, die Verhalten oder Leistung
                der Beschäftigten überwachen sollen (
                <Ext href={SRC.betrvg}>§ 87 Abs. 1 Nr. 6 BetrVG</Ext>). Ob das
                hier greift, klären Sie am besten vor dem Start.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Wer prüft nach?</strong> Microsoft will{" "}
                <Ext href={SRC.message}>weitere Modelle</Ext> in die
                EU-Datengrenze aufnehmen. Ein fester Termin im Quartal
                reicht, um Modelle und Einstellungen abzugleichen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Das ist eine Einordnung, keine Rechtsberatung. Den größeren Rahmen
              finden Sie im Beitrag{" "}
              <Link href="/blog/ki-datenschutz" className={linkClass}>
                KI und Datenschutz
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="vergleich">
              Wann reicht Claude in Copilot, wann passt ein eigener Zugang?
            </Typo.H2>
            <Typo.Paragraph>
              Claude in Copilot ist ein guter Weg, wenn Ihr Team ohnehin in
              Outlook, Teams und Word arbeitet und schon Copilot-Lizenzen hat.
              Copilot greift direkt auf Mails, Dateien und Termine zu, und der
              Vertrag mit Microsoft besteht bereits. Was die Lizenzen kosten,
              steht im Beitrag zu den{" "}
              <Link
                href="/blog/microsoft-365-copilot-kosten"
                className={linkClass}
              >
                Kosten von Microsoft 365 Copilot
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Ein eigener Zugang zu Claude lohnt sich in anderen Fällen:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Sie wollen Claude für alle, aber nicht für jeden Kopf eine
                Lizenz bezahlen.
              </Typo.ListItem>
              <Typo.ListItem>
                Claude soll mit Systemen außerhalb von Microsoft arbeiten, zum
                Beispiel mit DATEV oder Ihrem ERP.
              </Typo.ListItem>
              <Typo.ListItem>
                Sie wollen Modell, Region und Speicherung selbst festlegen,
                statt Voreinstellungen eines Anbieters nachzuziehen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Dafür betreiben wir das Private Claude AI Gateway bei AWS in
              Frankfurt: 1.500 Euro Einrichtung einmalig, danach zahlen Sie den
              Verbrauch und keine Lizenz pro Kopf. Mehr dazu unter{" "}
              <Link href="/managed-claude/claude-app" className={linkClass}>
                Claude App für Unternehmen
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Auch dort gibt es Grenzen. Das Gateway steht in Frankfurt, das
              Modell <Ext href={SRC.card55}>Opus 5.5</Ext> rechnet aber über das
              EU-Profil von AWS in mehreren EU-Regionen, nicht nur in
              Deutschland. Für <Ext href={SRC.card56}>Opus 5.6</Ext> gibt es
              bisher kein EU-Profil.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Beides schließt sich nicht aus. Welches Werkzeug bei welchen
              Aufgaben stärker ist, zeigt der{" "}
              <Link
                href="/blog/claude-cowork-vs-copilot-chatgpt"
                className={linkClass}
              >
                Vergleich von Claude, Copilot und ChatGPT
              </Link>
              .
            </Typo.Paragraph>
            <Typo.H3>Kanzleien und andere Berufsgeheimnisträger</Typo.H3>
            <Typo.Paragraph>
              Die EU-Datengrenze klärt den Ort, nicht die Verschwiegenheit. Nach{" "}
              <Ext href={SRC.stgb}>§ 203 StGB</Ext> dürfen
              Berufsgeheimnisträger Geheimnisse gegenüber mitwirkenden Personen
              nur offenbaren, soweit das für deren Tätigkeit erforderlich ist.
              Klären Sie deshalb vor der Freigabe, ob Ihre Verträge mit
              Microsoft dazu passen. Wie wir das bei Claude lösen, lesen Sie
              unter{" "}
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
                  question: "Ist Claude in Copilot in Deutschland eingeschaltet?",
                  answer:
                    "Oft ja. Seit dem 9. Dezember 2026 ist Claude für alle Benutzer an, wenn Ihr Unternehmen vorher keine Auswahl getroffen hatte. Hatte Ihre IT Claude gesperrt, bleibt es gesperrt. Den aktuellen Stand zeigt das Microsoft 365 Admin Center.",
                },
                {
                  question: "Ist Claude in Copilot DSGVO-konform nutzbar?",
                  answer:
                    "Das hängt von Einstellungen, Daten und Zweck ab. Mit Opus 5.5 und Sonnet 5.5, EU-Auswahl und ausgeschaltetem Flex Routing bleibt die Verarbeitung durch die Modelle laut Microsoft in der EU-Datengrenze. Rechtsgrundlage, Dokumentation und interne Regeln müssen Sie trotzdem selbst klären.",
                },
                {
                  question:
                    "Brauche ich für Claude in Copilot einen eigenen Vertrag mit Anthropic?",
                  answer:
                    "In der Regel nicht. Anthropic arbeitet als Unterauftragsverarbeiter von Microsoft, es gelten die Verträge mit Microsoft. Ausnahme sind Modelle mit der Kennzeichnung Anthropic models with Data Retention. Dort gelten die Bedingungen von Anthropic.",
                },
                {
                  question:
                    "Was passiert mit den Daten, die ich in Claude in Copilot eingebe?",
                  answer:
                    "Microsoft speichert Eingaben und Antworten als Copilot-Verlauf in Microsoft 365. Zum Training der Basismodelle werden sie laut Microsoft nicht verwendet. Anthropic speichert sie nur bei Modellen mit Datenspeicherung, meist bis zu 30 Tage, bei möglichen Regelverstößen bis zu zwei Jahre.",
                },
                {
                  question: "Kann ich Claude in Copilot wieder abschalten?",
                  answer:
                    "Ja, jederzeit. Im Microsoft 365 Admin Center wählen Sie bei Anthropic die Option No users. Manche Funktionen, die Claude voraussetzen, stehen dann nicht mehr zur Verfügung.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude in Copilot
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie sind unsicher, ob Claude in Copilot für Ihre Daten reicht oder
              ein eigener Zugang besser passt? Wir gehen Ihre Anforderungen mit
              Ihnen durch.{" "}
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
          <BlogLayout.NavigationItem idLink="automatisch-an">
            Schon an?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="modelle">
            Modelle in der EU
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="einstellungen">
            Drei Einstellungen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="grenzen">
            Grenzen der Zusage
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="entscheiden">
            Fünf Entscheidungen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="vergleich">
            Copilot oder eigener Zugang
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

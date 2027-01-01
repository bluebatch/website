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
  slug: "ki-praesentation-erstellen",
  author: "Max Hänsel",
  date: "2027-01-01",
  image: "/blog/ki-praesentation-erstellen/konzept.png",
  tags: ["ki", "automatisierung"] as BlogTagId[],
  publish: true,
};

const description =
  "KI-Präsentation erstellen mit Copilot, Claude oder ChatGPT: Anleitung in sechs Schritten, Prompts, Firmenvorlage und Umgang mit vertraulichen Daten.";

const imageAlt =
  "KI-Präsentation erstellen in sechs Schritten: Ziel, Material, Vorlage, Gliederung, Folien, Prüfung";

export const metadata: Metadata = {
  title: "KI-Präsentation erstellen in 6 Schritten | Bluebatch",
  description,
  openGraph: {
    title:
      "KI-Präsentation erstellen: Folien im Firmendesign in sechs Schritten",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/ki-praesentation-erstellen/konzept.png",
        width: 1200,
        height: 675,
        alt: imageAlt,
      },
    ],
  },
  alternates: { canonical: "/blog/ki-praesentation-erstellen" },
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

const OFFICE = "https://claude.com/docs/office-agents";
const DOCS_3P = "https://claude.com/docs/third-party/claude-desktop";
const PRIVACY = "https://privacy.claude.com/en/articles";
const GAMMA = "https://help.gamma.app/en/articles";

const SRC = {
  ppt: `${OFFICE}/powerpoint`,
  m365tp: `${OFFICE}/third-party-platforms`,
  m365: "https://claude.com/blog/claude-for-microsoft-365-enterprise",
  files:
    "https://support.claude.com/en/articles/12111783-create-and-edit-files-with-claude",
  slides: "https://claude.com/docs/cowork/overview",
  tpSlides: `${DOCS_3P}/design-and-slides`,
  training: `${PRIVACY}/7996868-is-my-data-used-for-model-training`,
  trainingPrivat: `${PRIVACY}/10023580-is-my-data-used-for-model-training`,
  copilot:
    "https://support.microsoft.com/de-de/office/erstellen-einer-neuen-pr%C3%A4sentation-mit-copilot-in-powerpoint-3222ee03-f5a4-4d27-8642-9c387ab4854d",
  copilotFaq:
    "https://support.microsoft.com/de-de/PowerPoint/frequently-asked-questions-about-copilot-in-powerpoint",
  msfree: "https://powerpoint.cloud.microsoft/create/de/presentation-maker/",
  openai: "https://help.openai.com/en/articles/20001242-chatgpt-for-powerpoint",
  gammaTraining: `${GAMMA}/12281928-does-gamma-use-my-content-to-train-its-ai-features`,
  gammaExport: `${GAMMA}/8022861-how-do-i-export-my-gamma`,
  canva: "https://www.canva.com/de_de/erstellen/ki-praesentation/",
  adobe: "https://www.adobe.com/de/express/create/ai/presentation",
  manus: "https://manus.im/de/tools/ai-presentation",
  felo: "https://felo.ai/de/slides/ai-slides",
  slidesgo: "https://slidesgo.com/de/ki/prasentationsen-erstellen",
  genially: "https://genially.com/de/erstellen/praesentationen/",
  art50: "https://www.buzer.de/50_KI-VO.htm",
  gammaImport: `${GAMMA}/11047840-how-can-i-import-slides-or-content-into-gamma`,
  retention: `${PRIVACY}/7996866-how-long-do-you-store-my-organization-s-data`,
  retentionPrivat: `${PRIVACY}/10023548-how-long-do-you-store-my-data`,
  awsAbuse:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html",
  art28: "https://dejure.org/gesetze/DSGVO/28.html",
  stgb: "https://dejure.org/gesetze/StGB/203.html",
};

const TOOLS = [
  {
    name: "Copilot in PowerPoint",
    href: SRC.copilotFaq,
    template: "Ja, auch als Marken-Kit",
    output: "Direkt in PowerPoint",
    note: "Firmendesign nur mit Lizenz für Microsoft Copilot",
  },
  {
    name: "Claude für PowerPoint",
    href: SRC.ppt,
    template: "Ja, liest Folienmaster und Layouts",
    output: "Direkt in PowerPoint",
    note: "Bezahltarif ab Pro oder eigener Cloud-Zugang der Firma nötig",
  },
  {
    name: "ChatGPT für PowerPoint",
    href: SRC.openai,
    template: "Ja, trifft den Stil laut OpenAI nicht immer genau",
    output: "Direkt in PowerPoint",
    note: "Umgang mit Daten hängt von Tarif und Einstellungen ab",
  },
  {
    name: "Claude im Chat",
    href: SRC.files,
    template: "Beispieldatei anhängen, Ergebnis prüfen",
    output: "PowerPoint oder PDF als Download",
    note: "In allen Tarifen, höchstens 30 MB je Datei",
  },
  {
    name: "Gamma",
    href: SRC.gammaTraining,
    template:
      "Import als Vorlage laut Gamma möglich, Layouts nach dem Export prüfen",
    output: "PowerPoint, PDF, PNG, Google Slides",
    note: "In Einzeltarifen ist Training mit Ihren Inhalten ab Werk erlaubt, in Business und Enterprise aus",
  },
];

const PROMPT_OUTLINE = `Lies die angehängten Unterlagen.
Ziel: [Wer soll nach der Präsentation was entscheiden?]
Publikum: [zum Beispiel Geschäftsführung, kennt das Projekt nicht]
Dauer: [15 Minuten]

Schreib noch keine Folien. Gib mir nur eine Gliederung:
- je Folie ein Titel als ganze Aussage
- darunter die eine Zahl oder Tatsache, die ihn belegt
- dazu die Fundstelle in den Unterlagen

Fehlt ein Beleg, schreib „Beleg fehlt“. Erfinde nichts.`;

const PROMPT_SLIDES = `Die Gliederung ist freigegeben. Baue zuerst nur Folie 1 bis 3.
- Nutze ausschließlich die Layouts dieser Vorlage
- Ein Gedanke je Folie, höchstens drei kurze Punkte
- Zahlen als Diagramm, das ich in PowerPoint bearbeiten kann
- Quelle jeder Zahl in die Notizen

Warte danach auf meine Rückmeldung.`;

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          KI-Präsentation erstellen: In sechs Schritten zu Folien im
          Firmendesign
        </BlogHero.Headline>
        <GeoSummary>
          Eine KI-Präsentation erstellen Sie so: Ziel und Material vorgeben,
          Gliederung freigeben, Folien in der eigenen Vorlage bauen lassen,
          Zahlen prüfen. Direkt in PowerPoint geht das mit Copilot, Claude oder
          ChatGPT. Für Unternehmen zählen zwei Fragen mehr als bunte Designs:
          Hält die KI Ihre Vorlage ein, und wohin gehen Ihre Daten?
        </GeoSummary>
        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>9 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2027-01-01">1. Januar 2027</BlogHero.Date>
        </BlogHero.Meta>
        <BlogHero.Image
          src="/blog/ki-praesentation-erstellen/konzept.png"
          alt={imageAlt}
        />
      </BlogHero>
      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung für Eilige</Typo.H2>
            <Typo.Paragraph>
              Wer eine KI-Präsentation erstellen will, findet Dutzende
              Werkzeuge, die aus einem Satz bunte Folien machen. Im Unternehmen
              reicht das selten. Dort gibt es eine Vorlage, interne Zahlen und
              jemanden, der am Ende für den Inhalt geradesteht. Das Wichtigste:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Bleiben Sie in PowerPoint.</strong>{" "}
                <Ext href={SRC.copilot}>Copilot</Ext>,{" "}
                <Ext href={SRC.ppt}>Claude</Ext> und{" "}
                <Ext href={SRC.openai}>ChatGPT</Ext> arbeiten direkt in der
                geöffneten Datei. Sie können jede Folie danach selbst ändern.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Erst die Gliederung, dann die Folien.</strong> Eine
                falsche Reihenfolge ändern Sie in der Gliederung in einer
                Minute, in zwölf fertigen Folien nicht.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Öffnen Sie zuerst Ihre Vorlage.</strong> Nur dann kann
                die KI Ihre Layouts, Schriften und Farben verwenden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Klären Sie den Weg der Daten vor dem Hochladen.</strong>{" "}
                Umsätze, Kundennamen und Mandate gehören nicht in ein privates
                Gratis-Konto.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Prüfen Sie jede Zahl.</strong> Anthropic rät selbst
                davon ab,{" "}
                <Ext href={SRC.ppt}>
                  fertige Kundenunterlagen ohne menschliche Prüfung
                </Ext>{" "}
                mit Claude zu erstellen.
              </Typo.ListItem>
            </Typo.List>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="werkzeuge">
              Welche KI erstellt PowerPoint-Präsentationen?
            </Typo.H2>
            <Typo.Paragraph>
              Es gibt drei Wege. Die KI sitzt als Seitenleiste in PowerPoint.
              Oder Sie bitten einen Chat um eine fertige Datei. Oder Sie
              arbeiten in einem eigenen Werkzeug im Browser und exportieren am
              Ende. Für die meisten Firmen passt aus unserer Sicht der erste Weg
              am besten, weil Ihre Vorlage schon da ist.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Werkzeug</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Ihre Firmenvorlage
                  </DataTable.HeaderCell>
                  <DataTable.HeaderCell>Ausgabe</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Worauf Sie achten sollten
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {TOOLS.map(({ name, template, output, note, href }) => (
                  <DataTable.Row key={name}>
                    <DataTable.Cell bold>
                      <Ext href={href}>{name}</Ext>
                    </DataTable.Cell>
                    <DataTable.Cell>{template}</DataTable.Cell>
                    <DataTable.Cell>{output}</DataTable.Cell>
                    <DataTable.Cell>{note}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Gamma kann eine PowerPoint-Datei{" "}
              <Ext href={SRC.gammaImport}>als Vorlage importieren</Ext>. Beim
              Export zurück nach PowerPoint können sich{" "}
              <Ext href={SRC.gammaExport}>Layouts verschieben</Ext>.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Im Browser arbeiten auch <Ext href={SRC.canva}>Canva</Ext>,{" "}
              <Ext href={SRC.adobe}>Adobe Express</Ext>,{" "}
              <Ext href={SRC.manus}>Manus</Ext>, <Ext href={SRC.felo}>Felo</Ext>
              , <Ext href={SRC.slidesgo}>Slidesgo</Ext> und{" "}
              <Ext href={SRC.genially}>Genially</Ext>. Wir haben sie nicht
              einzeln getestet. Stellen Sie bei jedem dieselben zwei Fragen:
              Kommt eine PowerPoint-Datei heraus, die Ihr Team weiter bearbeiten
              kann? Und gibt es einen Geschäftsvertrag für Ihre Daten?
            </Typo.Paragraph>
            <Typo.H3>Was ist kostenlos, und wo ist Schluss?</Typo.H3>
            <Typo.Paragraph>
              Claude erstellt PowerPoint-Dateien im Chat{" "}
              <Ext href={SRC.files}>in allen Tarifen, auch im kostenlosen</Ext>.
              Das Add-in in PowerPoint braucht dagegen{" "}
              <Ext href={SRC.ppt}>einen Bezahltarif</Ext> oder einen eigenen
              Cloud-Zugang Ihrer Firma. ChatGPT für PowerPoint gibt es laut
              OpenAI <Ext href={SRC.openai}>auch für kostenlose Konten</Ext>.
              Bei Microsoft hängen die KI-Funktionen{" "}
              <Ext href={SRC.msfree}>von Plan und Lizenz</Ext> ab. Gamma setzt
              im Gratis-Tarif <Ext href={SRC.gammaExport}>ein eigenes Logo</Ext>{" "}
              auf den Export.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für eine Vereinsfeier oder einen Vortrag ohne interne Daten genügt
              das. Für Firmenunterlagen ist ein Gratis-Konto der falsche Ort.
              Verarbeitet ein Anbieter personenbezogene Daten in Ihrem Auftrag,
              verlangt <Ext href={SRC.art28}>Art. 28 DSGVO</Ext> einen Vertrag.
              Bei Claude gibt es ihn für Privatkonten nicht, wie der Beitrag{" "}
              <Link href="/blog/claude-avv" className={linkClass}>
                Claude AVV
              </Link>{" "}
              zeigt.
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="anleitung">
              KI-Präsentation erstellen: Anleitung in sechs Schritten
            </Typo.H2>
            <Typo.Paragraph>
              Der Ablauf ist in allen drei Werkzeugen gleich. Der erste Entwurf
              steht meist nach wenigen Minuten. Planen Sie die gesparte Zeit für
              Prüfung und Feinschliff ein, dort entscheidet sich die Qualität.
            </Typo.Paragraph>
            <Typo.H3>1. Ziel in einem Satz festlegen</Typo.H3>
            <Typo.Paragraph>
              Wer sitzt im Raum, und was soll danach entschieden sein? „Die
              Geschäftsführung soll das Budget für das zweite Lager freigeben“
              führt zu besseren Folien als „Präsentation zum Lager“.
            </Typo.Paragraph>
            <Typo.H3>2. Material auswählen</Typo.H3>
            <Typo.Paragraph>
              Geben Sie der KI wenige, aktuelle Unterlagen statt eines ganzen
              Ordners. Aus einem Word-Bericht, einem PDF oder einer
              Excel-Tabelle lassen sich die Kernaussagen gut ziehen. Nutzen Sie
              in Word echte Überschriften. Microsoft empfiehlt das für Copilot,
              weil die KI{" "}
              <Ext href={SRC.copilot}>die Struktur des Dokuments</Ext> dann
              besser versteht.
            </Typo.Paragraph>
            <Typo.H3>3. Firmenvorlage öffnen</Typo.H3>
            <Typo.Paragraph>
              Starten Sie mit einer Kopie Ihrer Vorlage, nicht mit einer leeren
              Datei. Das raten <Ext href={SRC.copilot}>Microsoft</Ext> und{" "}
              <Ext href={SRC.ppt}>Anthropic</Ext> gleichermaßen.
            </Typo.Paragraph>
            <Typo.H3>4. Gliederung anfordern und freigeben</Typo.H3>
            <Typo.Paragraph>
              Lassen Sie sich zuerst nur die Titel geben. Jeder Titel soll eine
              Aussage sein, kein Schlagwort. Diesen Prompt können Sie
              übernehmen:
            </Typo.Paragraph>
            <CodeBlock language="text" fileName="Prompt 1: Gliederung">
              {PROMPT_OUTLINE}
            </CodeBlock>
            <Typo.H3>5. Folien bauen und straffen</Typo.H3>
            <Typo.Paragraph>
              Erst wenn die Gliederung stimmt, entstehen die Folien. Beginnen
              Sie mit zwei oder drei. Passt der Stil, folgt der Rest.
            </Typo.Paragraph>
            <CodeBlock language="text" fileName="Prompt 2: Folien">
              {PROMPT_SLIDES}
            </CodeBlock>
            <Typo.Paragraph>
              Danach ändern Sie Folie für Folie. Sagen Sie immer dazu, was
              gleich bleiben soll, zum Beispiel: „Kürze Folie 4 auf einen Satz
              und ein Diagramm. Alle anderen Folien bleiben unverändert.“
            </Typo.Paragraph>
            <Typo.H3>6. Prüfen und freigeben</Typo.H3>
            <Typo.Paragraph>
              Ein Mensch liest den ganzen Foliensatz, bevor er das Haus
              verlässt. Die Prüfliste dafür finden Sie weiter unten.
            </Typo.Paragraph>
            <Typo.H3>Wofür sich das im Alltag lohnt</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Angebot:</strong> Aus Leistungsbeschreibung und
                Gesprächsnotiz wird eine kurze Vorstellung für den Kunden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Quartalsbericht:</strong> Aus Tabelle und Kommentar
                entstehen Diagramme mit einer Aussage je Folie.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Mandantentermin:</strong> Aus einem langen Schreiben
                werden fünf Folien in einfacher Sprache.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Schulung:</strong> Aus einer Arbeitsanweisung wird eine
                Einführung für neue Kollegen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Kommt derselbe Bericht jeden Monat, lohnt sich eine feste
              Anweisung, die Claude jedes Mal befolgt. Wie das geht, steht im
              Beitrag zu{" "}
              <Link href="/blog/claude-skills" className={linkClass}>
                Claude Skills
              </Link>
              .
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="claude">
              Claude in PowerPoint: was das Add-in kann
            </Typo.H2>
            <Typo.Paragraph>
              Claude für PowerPoint ist eine Seitenleiste. Claude liest den{" "}
              <Ext href={SRC.ppt}>
                Folienmaster, die Layouts, Schriften und Farben
              </Ext>{" "}
              Ihrer Datei und baut neue Folien damit. Aus Stichpunkten macht es
              Diagramme, die Sie in PowerPoint weiter bearbeiten können.
              Einzelne Folien ändert es, ohne den Rest neu zu erzeugen.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Am 16. Dezember 2026 hat Anthropic den Folienbau überarbeitet.
              Claude soll sich laut <Ext href={SRC.m365}>Ankündigung</Ext>{" "}
              besser an Firmenvorlagen halten und mehrere Folien gleichzeitig
              bearbeiten. Die erste Folie dient dann als Stilvorlage für den
              Rest.
            </Typo.Paragraph>
            <Typo.H3>So richten Sie es ein</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Einzeln:</strong> „Claude for Microsoft 365“ im
                Microsoft Marketplace installieren, in PowerPoint öffnen und mit
                dem Claude-Konto <Ext href={SRC.ppt}>anmelden</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Für alle:</strong> Ihre IT verteilt das Add-in im
                Microsoft 365 Admin Center an Gruppen oder die ganze Firma.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Voraussetzung:</strong> PowerPoint im Web, auf dem Mac
                oder unter Windows mit Microsoft-365-Abo. Kaufversionen von{" "}
                <Ext href={SRC.ppt}>PowerPoint 2016 und 2019</Ext> sowie iPad
                und Android gehen nicht.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Es gibt noch zwei Wege ohne Add-in. Im Chat erstellt Claude{" "}
              <Ext href={SRC.files}>
                eine PowerPoint-Datei zum Herunterladen
              </Ext>
              . Mit Claude Slides bearbeiten Sie die Präsentation{" "}
              <Ext href={SRC.slides}>in Claude selbst</Ext> und exportieren sie
              nach PowerPoint oder PDF. Soll der Foliensatz exakt auf Ihrem
              Folienmaster liegen, würden wir mit dem Add-in beginnen.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Nutzen Sie nur Dateien aus vertrauenswürdiger Quelle. In fremden
              Vorlagen können <Ext href={SRC.ppt}>versteckte Anweisungen</Ext>{" "}
              stecken, die Claude zu ungewollten Aktionen verleiten.
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="vorlage">
              So bereiten Sie Ihre Firmenvorlage auf KI vor
            </Typo.H2>
            <Typo.Paragraph>
              Viele Vorlagen sind über Jahre gewachsen. Menschen kommen damit
              zurecht, eine KI greift leicht zum falschen Layout. Diese
              Vorbereitung empfehlen wir, sie ist einmalige Arbeit:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Ausmisten:</strong> Behalten Sie die Layouts, die Sie
                wirklich nutzen. Löschen Sie doppelte und veraltete.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Sprechend benennen:</strong> „Zwei Spalten mit Bild
                rechts“ hilft mehr als „Benutzerdefiniertes Layout 7“.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Platzhalter verwenden:</strong> Titel und Text gehören
                in echte Platzhalter, nicht in lose Textfelder.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Farben und Schriften im Design hinterlegen:</strong>{" "}
                Dann muss die KI keine Farbwerte raten.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Regeln aufschreiben:</strong> Zum Beispiel „Titel
                höchstens zwei Zeilen, Orange nur für Warnungen“. In Claude für
                PowerPoint gehört das in das{" "}
                <Ext href={SRC.ppt}>Feld für dauerhafte Anweisungen</Ext>. In
                Copilot kann Ihre Firma ein{" "}
                <Ext href={SRC.copilot}>Marken-Kit</Ext> hinterlegen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Testen Sie die Vorlage mit drei Folien: Titel, Text mit Bild,
              Diagramm. Sitzen diese drei, können Sie das Team einladen.
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="daten">
              Wohin gehen Ihre Folien? Vertrauliche Inhalte richtig behandeln
            </Typo.H2>
            <Typo.Paragraph>
              Diese Frage kommt in vielen Anleitungen zu kurz. Dabei stecken
              gerade in Präsentationen Umsätze, Personalzahlen und Kundennamen.
              Am Beispiel Claude für PowerPoint gibt es zwei Wege:
            </Typo.Paragraph>
            <BlogImage
              src="/blog/ki-praesentation-erstellen/datenweg.png"
              alt="Zwei Wege für Claude in PowerPoint: mit Claude-Konto gehen Inhalte an Anthropic, über den eigenen Cloud-Zugang nur an den gewählten Anbieter wie Amazon Bedrock"
              width={1200}
              height={675}
            />
            <Typo.H3>Weg 1: Anmeldung mit dem Claude-Konto</Typo.H3>
            <Typo.Paragraph>
              Ihr Gespräch, die gelesenen Folieninhalte und Ihre Anhänge gehen
              an Anthropic. Dort werden sie{" "}
              <Ext href={SRC.ppt}>innerhalb von 30 Tagen gelöscht</Ext>, mit
              Ausnahmen: Inhalte, die gegen die Nutzungsregeln verstoßen, kann
              Anthropic <Ext href={SRC.retention}>bis zu 2 Jahre</Ext>{" "}
              aufbewahren. Eine eigene Löschfrist, die Ihre Firma mit Anthropic
              eingestellt hat, übernimmt das Add-in nicht. In den
              Geschäftstarifen nutzt Anthropic Ihre Inhalte{" "}
              <Ext href={SRC.training}>ab Werk nicht zum Training</Ext>. In
              Privattarifen wie Free, Pro und Max hängt das{" "}
              <Ext href={SRC.trainingPrivat}>von Ihrer Einstellung</Ext> ab.
              Erlauben Sie es, kann Anthropic die Daten ohne direkten
              Personenbezug <Ext href={SRC.retentionPrivat}>bis zu 5 Jahre</Ext>{" "}
              speichern.
            </Typo.Paragraph>
            <Typo.H3>Weg 2: über den eigenen Cloud-Zugang</Typo.H3>
            <Typo.Paragraph>
              Ihre IT kann das Add-in mit{" "}
              <Ext href={SRC.m365tp}>
                Amazon Bedrock, Google Cloud, Microsoft Foundry oder einem
                eigenen Gateway
              </Ext>{" "}
              verbinden. Einzelne Claude-Konten sind dann nicht nötig. Eingaben
              und Antworten gehen nur an den gewählten Anbieter. Anthropic
              erhält weiterhin technische Nutzungsdaten, aber keine Prompts und
              keine Antworten. Bei Microsoft Foundry ist das anders, dort
              betreibt Anthropic die Modelle selbst.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Dafür fehlen Funktionen. Über Bedrock gibt es im Add-in unter
              anderem{" "}
              <Ext href={SRC.m365tp}>
                keine Websuche, keine Codeausführung und kein Diktat
              </Ext>
              . Für Folien aus eigenen Unterlagen ist das meist zu verschmerzen.
              In welcher Region die Daten verarbeitet werden, hängt bei Bedrock
              vom gewählten Modell und Profil ab. Auch dort kann gespeichert
              werden: Bei Claude Opus 5.6 bewahrt AWS Ein- und Ausgaben{" "}
              <Ext href={SRC.awsAbuse}>bis zu 30 Tage</Ext> auf. Mehr dazu lesen
              Sie im Beitrag zu{" "}
              <Link href="/blog/claude-opus-5-6" className={linkClass}>
                Claude Opus 5.6
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Auch Claude Desktop hat in dieser Betriebsart eine Folienfunktion
              von Anthropic. Sie ist{" "}
              <Ext href={SRC.tpSlides}>ab Werk ausgeschaltet</Ext>, kann ein
              hinterlegtes Design System befolgen und exportiert nach
              PowerPoint, PDF und HTML. Mit Kollegen teilen lassen sich die
              Folien dort nicht, dafür ist der Export da.
            </Typo.Paragraph>
            <Typo.H3>Was das für Kanzleien heißt</Typo.H3>
            <Typo.Paragraph>
              Folien für einen Mandantentermin enthalten schnell Geheimnisse,
              die <Ext href={SRC.stgb}>§ 203 StGB</Ext> schützt. Anthropic
              empfiehlt das Add-in nicht für{" "}
              <Ext href={SRC.ppt}>
                hochsensible oder regulierte Daten ohne passende Kontrollen
              </Ext>
              . Klären Sie deshalb zuerst Vertrag und Verpflichtung zur
              Verschwiegenheit. Was dazugehört, steht im Beitrag{" "}
              <Link href="/blog/claude-avv" className={linkClass}>
                Claude AVV
              </Link>
              . Bis dahin empfehlen wir: Ersetzen Sie Namen und Zahlen durch
              Platzhalter. Tragen Sie die echten Werte erst am Schluss von Hand
              ein und nutzen Sie das Add-in danach nicht mehr. Lässt sich der
              Mandant trotzdem erkennen, lassen Sie die KI weg. Das ist eine
              Einordnung, keine Rechtsberatung.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Nutzen Sie Copilot mit Claude-Modellen, gelten wieder andere
              Regeln. Die erklärt der Beitrag{" "}
              <Link href="/blog/claude-in-copilot" className={linkClass}>
                Claude in Copilot
              </Link>
              .
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="kennzeichnung">
              Müssen Sie eine KI-Präsentation kennzeichnen?
            </Typo.H2>
            <Typo.Paragraph>
              Meistens nicht.{" "}
              <Ext href={SRC.art50}>Art. 50 Abs. 4 der KI-Verordnung</Ext>{" "}
              verpflichtet Unternehmen, die KI einsetzen, in zwei Fällen zur
              Offenlegung:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Deepfakes:</strong> Bilder, Ton oder Videos, die
                künstlich erzeugt oder verändert sind und fälschlich echt
                wirken.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>
                  Veröffentlichte Texte zu Angelegenheiten von öffentlichem
                  Interesse:
                </strong>{" "}
                Die Pflicht entfällt, wenn ein Mensch den Text geprüft hat und
                jemand die redaktionelle Verantwortung trägt.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Ein Angebot oder ein interner Bericht fällt nach unserer
              Einschätzung in der Regel nicht darunter. Vorsicht gilt bei
              täuschend echten Bildern, etwa von Personen oder Orten. Verträge,
              Kundenvorgaben oder Ihre eigenen Regeln können mehr verlangen. Das
              ist eine Einordnung, keine Rechtsberatung.
            </Typo.Paragraph>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="pruefliste">
              Prüfliste: Bevor die Präsentation rausgeht
            </Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                <strong>Nur die Titel lesen.</strong> Ergeben sie allein eine
                schlüssige Geschichte?
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Jede Zahl gegen die Quelle halten.</strong> Auch Summen,
                Prozentwerte und Einheiten.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Diagramme prüfen.</strong> Stimmen Achsen, Zeitraum und
                Beschriftung?
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Namen, Daten und Zitate prüfen.</strong> Was nicht
                belegt ist, fliegt raus.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Notizen und ausgeblendete Folien öffnen.</strong> Dort
                bleiben gern interne Kommentare stehen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Bilder klären.</strong> Dürfen Sie das Bild verwenden,
                und wirkt es nicht echter, als es ist?
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Eine Person benennen.</strong> Sie gibt den Foliensatz
                frei und kennt jede Aussage darin.
              </Typo.ListItem>
            </Typo.List>
          </div>
          <Separator />
          <div>
            <Typo.H2 id="bluebatch">Was wir dazu beitragen</Typo.H2>
            <Typo.Paragraph>
              Wir betreiben Claude für Kanzleien und Mittelstand über unser
              Private Claude AI Gateway, mit Verarbeitung in Frankfurt. Wie wir
              mit Daten umgehen, steht unter{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude und Datenschutz
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für Entwürfe und Folien im eigenen Design haben wir ein eigenes
              Thema:{" "}
              <Link
                href="/managed-claude/integrationen/open-design"
                className={linkClass}
              >
                Open Design
              </Link>
              . Das ist nicht Claude Design. Claude Design ist ein Produkt von
              Anthropic und in unserem Gateway nicht enthalten. Welche Lösung zu
              Ihrer Vorlage und Ihren Daten passt, klären wir mit Ihnen vor der
              Einrichtung.
            </Typo.Paragraph>
          </div>
          <Separator />
          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zur KI-Präsentation"
              faqs={[
                {
                  question: "Kann Claude PowerPoint-Präsentationen erstellen?",
                  answer:
                    "Ja, auf drei Wegen. Das Add-in arbeitet direkt in PowerPoint und nutzt Ihre Vorlage, es braucht einen Bezahltarif oder einen eigenen Cloud-Zugang der Firma. Im Chat erstellt Claude in allen Tarifen eine PowerPoint-Datei zum Herunterladen. Mit Claude Slides bearbeiten Sie die Folien in Claude und exportieren sie.",
                },
                {
                  question: "Wie integriert man Claude in PowerPoint?",
                  answer:
                    "Installieren Sie „Claude for Microsoft 365“ aus dem Microsoft Marketplace, öffnen Sie das Add-in in PowerPoint und melden Sie sich an. In Firmen kann die IT es zentral im Microsoft 365 Admin Center verteilen, auf Wunsch mit eigenem Cloud-Zugang statt einzelner Claude-Konten.",
                },
                {
                  question: "Kann ChatGPT auch PowerPoints erstellen?",
                  answer:
                    "Ja. ChatGPT für PowerPoint ist eine Seitenleiste in PowerPoint und erstellt oder ändert Folien in der geöffneten Datei. OpenAI weist darauf hin, dass neue Folien den gewünschten Stil nicht immer genau treffen.",
                },
                {
                  question:
                    "Wie kann ich kostenlos eine KI-Präsentation erstellen?",
                  answer:
                    "Claude erstellt auch im kostenlosen Tarif PowerPoint-Dateien im Chat, und ChatGPT für PowerPoint ist laut OpenAI auch für kostenlose Konten verfügbar. Nutzen Sie solche Konten nur für Inhalte ohne interne oder personenbezogene Daten.",
                },
                {
                  question: "Was ist die beste KI für Präsentationen?",
                  answer:
                    "Das hängt von Ihrer Umgebung ab. Arbeitet Ihr Team in PowerPoint mit fester Vorlage, testen Sie Copilot und Claude mit derselben Aufgabe und derselben Vorlage. Für freie Gestaltung ohne Vorlage sind Werkzeuge im Browser wie Gamma oder Canva einen Blick wert.",
                },
              ]}
            />
          </div>
          <Separator />
          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Bringen Sie Ihre Vorlage und eine echte Präsentation ohne
              vertrauliche Inhalte mit. Wir zeigen Ihnen, was mit Claude daraus
              wird und welcher Datenweg zu Ihnen passt.{" "}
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
          <BlogLayout.NavigationItem idLink="werkzeuge">
            Werkzeuge im Vergleich
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="anleitung">
            Sechs Schritte
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="claude">
            Claude in PowerPoint
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="vorlage">
            Vorlage vorbereiten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="daten">
            Vertrauliche Inhalte
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kennzeichnung">
            Kennzeichnung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="pruefliste">
            Prüfliste
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bluebatch">
            Claude im Unternehmen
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

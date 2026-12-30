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
  slug: "claude-agenten-einrichten",
  author: "Max Hänsel",
  date: "2026-12-28",
  image: "/blog/claude-agenten-einrichten/konzept.png",
  tags: ["ki", "automatisierung"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Agenten einrichten ohne Programmieren: fünf Schritte mit Vorlage, dazu Rechte, Kosten und die Frage, wo Ihre Daten verarbeitet werden.";

export const metadata: Metadata = {
  title: "Claude Agenten einrichten ohne Code | Bluebatch",
  description,
  openGraph: {
    title: "Claude Agenten einrichten: Anleitung ohne Programmieren",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-agenten-einrichten/konzept.png",
        width: 1200,
        height: 675,
        alt: "Fünf Bausteine eines Claude Agenten: Projekt, Skill, Konnektor, Zeitplan und Freigabe",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-agenten-einrichten",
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

const HELP = "https://support.claude.com/en/articles";
const DESKTOP_3P = "https://claude.com/docs/third-party/claude-desktop";

const SRC = {
  agents: "https://www.anthropic.com/engineering/building-effective-agents",
  cowork: `${HELP}/13345190-get-started-with-claude-cowork`,
  unified: `${HELP}/16761823-claude-cowork-and-chat-are-one-claude`,
  schedule: `${HELP}/13854387-schedule-recurring-tasks-in-claude-cowork`,
  projects: `${HELP}/14116274-organize-your-tasks-with-projects-in-cowork`,
  skills: `${HELP}/12512198-use-custom-skills`,
  plugins: `${HELP}/13837440-use-plugins-in-cowork`,
  safety: `${HELP}/13364135-use-claude-cowork-safely`,
  team: `${HELP}/13455879-use-claude-cowork-on-team-and-enterprise-plans`,
  duet: `${HELP}/17631495`,
  servers:
    "https://privacy.claude.com/en/articles/7996890-where-are-your-servers-located-do-you-host-your-models-on-eu-servers",
  pricing: "https://claude.com/pricing",
  overview3p: `${DESKTOP_3P}/overview`,
  schedule3p: `${DESKTOP_3P}/scheduled-tasks`,
  features3p: `${DESKTOP_3P}/feature-matrix`,
  bedrock3p: `${DESKTOP_3P}/bedrock`,
  subagents: "https://code.claude.com/docs/en/sub-agents",
  managedAgents:
    "https://platform.claude.com/docs/en/managed-agents/overview",
  opus55:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html",
  stgb: "https://www.gesetze-im-internet.de/stgb/__203.html",
};

const WAYS = [
  ["Projekt im Chat", "Wiederkehrende Fragen und Texte", "Nein"],
  ["Cowork mit Skill und Zeitplan", "Ganze Aufgaben, auch regelmäßig", "Nein"],
  ["Subagent in Claude Code", "Softwareentwicklung", "Technik-Grundlagen"],
  [
    "Managed Agents oder Agent SDK",
    "Agenten in eigener Software",
    "Ja",
  ],
];

const BLOCKS = [
  ["Projekt", "Worum geht es, welche Regeln gelten?", "Stellenbeschreibung"],
  ["Skill", "Wie läuft die Aufgabe genau ab?", "Arbeitsanweisung"],
  ["Konnektor", "Welche Programme darf Claude nutzen?", "Zugänge"],
  ["Zeitplan", "Wann soll es passieren?", "Kalender"],
  ["Freigabe", "Was darf ohne Rückfrage passieren?", "Unterschriftsregel"],
];

const INSTRUCTIONS = `
Ziel
Jeden Montag eine Übersicht aller offenen Angebote,
die älter als 14 Tage sind.

Quellen
Nur der Ordner "Offene Angebote" und der Kalender des Vertriebs.

Ergebnis
Eine Tabelle mit Kunde, Betrag, Datum, letztem Kontakt und
Vorschlag für den nächsten Schritt. Älteste Angebote zuerst.

Regeln
- Fehlt eine Angabe, "unbekannt" eintragen. Nichts schätzen.
- Keine E-Mails senden, keine Dateien ändern oder löschen.
- Am Ende melden, wie viele Angebote geprüft wurden.

Anhalten und nachfragen
Wenn der Ordner leer ist oder zwei Angebote sich
widersprechen. Bei einem Lauf nach Zeitplan offene Punkte
oben im Ergebnis nennen.
`;

const TASKS = [
  [
    "Guter Start",
    "Wochenübersicht, Zusammenfassung von Besprechungsnotizen, Marktbeobachtung",
    "Liest nur, ein Fehler fällt beim Prüfen auf",
  ],
  [
    "Später",
    "Antwortentwürfe, Angebotsentwürfe, Daten aus PDFs in Tabellen",
    "Ein Mensch prüft jedes Ergebnis, bevor es rausgeht",
  ],
  [
    "Nicht allein lassen",
    "Zahlungen, Kündigungen, Versand an Kunden, Löschen von Daten",
    "Schwer oder gar nicht rückgängig zu machen",
  ],
];

const LOCATIONS = [
  [
    "Verarbeitung",
    "Server von Anthropic und dessen Cloud-Anbietern",
    "AWS, je nach Profil in einer Region oder verteilt innerhalb der EU",
  ],
  ["Gesprächsverlauf", "Claude-Konto, Speicherung in den USA", "Auf dem Rechner"],
  [
    "Geplante Aufgaben",
    "Laufen auch bei ausgeschaltetem Rechner",
    "Rechner muss wach und die App offen sein",
  ],
  ["Web und Handy", "Ja", "Nein"],
  ["Teilen zwischen Nutzern", "Ja, bei Team und Enterprise", "Nein"],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Agenten einrichten: Anleitung ohne Programmieren
        </BlogHero.Headline>

        <GeoSummary>
          Claude Agenten einrichten geht ohne Programmieren: Sie legen ein
          Projekt mit Anweisungen an, hinterlegen den Ablauf als Skill,
          verbinden die nötigen Programme und geben einen Zeitplan vor. Claude
          Cowork erledigt die Aufgabe dann selbstständig. Nötig ist ein
          bezahlter Plan. Entscheidend sind enge Zugriffsrechte und ein Mensch,
          der die Ergebnisse prüft.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>9 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-28">28. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-agenten-einrichten/konzept.png"
          alt="Fünf Bausteine eines Claude Agenten: Das Projekt gibt Ziel und Regeln vor, der Skill den Ablauf, der Konnektor den Zugriff, der Zeitplan den Termin und die Freigabe die Grenzen"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Wer Claude Agenten einrichten will, braucht dafür keine
              Entwickler. Den Agenten gibt es nämlich schon: Claude Cowork
              arbeitet mit{" "}
              <Ext href={SRC.cowork}>derselben Technik wie Claude Code</Ext>,
              nur ohne Terminal. Sie bauen ihn nicht, Sie arbeiten ihn ein, wie
              einen neuen Kollegen. Das Wichtigste:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Fünf Bausteine reichen:</strong> Projekt, Skill,
                Konnektor, Zeitplan und Freigabe.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Klein anfangen:</strong> Der erste Agent liest nur und
                liefert einen Entwurf. Verschicken und Löschen bleiben bei
                Menschen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Vor dem Start klären, wo er läuft:</strong> Cowork in
                der Cloud rechnet bei Anthropic und speichert in den USA. Für
                sensible Daten gibt es den Weg über AWS in der EU, mit anderen
                Grenzen.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="wege">
              Was ist ein Claude Agent, und welcher Weg passt?
            </Typo.H2>
            <Typo.Paragraph>
              Im Chat stellen Sie eine Frage und bekommen eine Antwort. Ein
              Agent bekommt ein Ziel. Er plant die Schritte, nutzt Programme und
              gibt ein fertiges Ergebnis ab. Anthropic zieht die Grenze so: Ein
              Agent{" "}
              <Ext href={SRC.agents}>
                steuert seinen Ablauf und seine Werkzeuge selbst
              </Ext>
              , ein Workflow folgt einem festen Pfad.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Vier Wege führen zu einem Agenten mit Claude:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Weg</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Passt für</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Programmieren nötig?</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {WAYS.map(([way, use, code]) => (
                  <DataTable.Row key={way}>
                    <DataTable.Cell bold>{way}</DataTable.Cell>
                    <DataTable.Cell>{use}</DataTable.Cell>
                    <DataTable.Cell>{code}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              <Ext href={SRC.subagents}>Subagenten</Ext> und{" "}
              <Ext href={SRC.managedAgents}>Managed Agents</Ext> (noch in der
              Beta) richten sich an Entwickler. Für Büro, Vertrieb, Einkauf und
              Kanzlei ist der zweite Weg der
              richtige, um ihn geht es hier. Cowork gehört zu allen{" "}
              <Ext href={SRC.cowork}>bezahlten Plänen</Ext>. Anthropic führt
              Chat und Cowork gerade{" "}
              <Ext href={SRC.unified}>zu einer Oberfläche zusammen</Ext>. Sehen
              Sie im Eingabefeld keine Auswahl zwischen beiden mehr, haben Sie
              die neue Version und starten Aufgaben direkt im Gespräch.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bausteine">
              Die fünf Bausteine eines Claude Agenten
            </Typo.H2>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Baustein</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Beantwortet</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Entspricht beim neuen Kollegen
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {BLOCKS.map(([name, question, analogy]) => (
                  <DataTable.Row key={name}>
                    <DataTable.Cell bold>{name}</DataTable.Cell>
                    <DataTable.Cell>{question}</DataTable.Cell>
                    <DataTable.Cell>{analogy}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Ein Projekt bringt{" "}
              <Ext href={SRC.projects}>
                eigene Anweisungen, Dateien, geplante Aufgaben und ein Gedächtnis
              </Ext>{" "}
              mit. Ein Skill ist eine Anleitung für genau einen Ablauf. Beide
              warten, bis jemand eine Aufgabe stellt. Erst der Zeitplan sorgt
              dafür, dass Claude von selbst loslegt.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="anleitung">
              Claude Agenten einrichten in fünf Schritten
            </Typo.H2>
            <Typo.Paragraph>
              Als Beispiel dient eine Aufgabe, die in vielen Betrieben liegen
              bleibt: jeden Montag eine Übersicht der offenen Angebote, bei
              denen jemand nachfassen sollte.
            </Typo.Paragraph>

            <Typo.H3>1. Die richtige Aufgabe wählen</Typo.H3>
            <Typo.Paragraph>
              Vier Fragen helfen bei der Auswahl. Viermal Ja heißt: gut
              geeignet.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Kommt die Aufgabe mindestens einmal pro Woche vor?
              </Typo.ListItem>
              <Typo.ListItem>
                Könnten Sie den Ablauf einem neuen Kollegen auf einer Seite
                erklären?
              </Typo.ListItem>
              <Typo.ListItem>
                Erkennen Sie in fünf Minuten, ob das Ergebnis stimmt?
              </Typo.ListItem>
              <Typo.ListItem>
                Reicht es, wenn Claude liest und einen Entwurf liefert?
              </Typo.ListItem>
            </Typo.List>

            <Typo.H3>2. Projekt anlegen und Anweisungen schreiben</Typo.H3>
            <Typo.Paragraph>
              Legen Sie unter <strong>Projects</strong> ein neues Projekt an und
              geben Sie ihm die nötigen Dateien. In die Anweisungen gehören Ziel,
              Quellen, Ergebnis und Regeln. Wichtig ist der letzte Teil: wann
              Claude anhalten soll, statt zu raten.
            </Typo.Paragraph>
            <CodeBlock language="text" fileName="Projektanweisungen (Vorlage)">
              {INSTRUCTIONS}
            </CodeBlock>

            <Typo.H3>3. Einmal gemeinsam erledigen, dann als Skill sichern</Typo.H3>
            <Typo.Paragraph>
              Lassen Sie Claude die Aufgabe einmal vor Ihren Augen machen und
              korrigieren Sie jeden Schritt. Danach bitten Sie Claude, aus dem
              Ablauf einen Skill zu bauen. Ihre Korrekturen stecken dann in der
              Anleitung und nicht nur in einem alten Gespräch.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Achten Sie auf die Beschreibung des Skills. An ihr{" "}
              <Ext href={SRC.skills}>
                erkennt Claude, wann der Skill gebraucht wird
              </Ext>
              . „Hilft bei Angeboten“ ist zu vage. Besser: „Nutzen, wenn eine
              Übersicht offener Angebote erstellt werden soll.“ Mehr dazu steht
              im Beitrag{" "}
              <Link href="/blog/claude-skills" className={linkClass}>
                Claude Skills im Unternehmen
              </Link>
              .
            </Typo.Paragraph>

            <Typo.H3>4. Programme verbinden, aber sparsam</Typo.H3>
            <Typo.Paragraph>
              Konnektoren geben Claude Zugriff auf Postfach, Kalender oder
              Ablage. Verbinden Sie nur, was diese eine Aufgabe braucht. Unter{" "}
              <strong>Permissions</strong> stellen Sie je Werkzeug ein, ob
              Claude es frei nutzen darf, fragen muss oder nie verwenden soll.
              Lesen dürfen Sie meist erlauben. Senden und Löschen{" "}
              <strong>sperren</strong> Sie für den Anfang mit{" "}
              <Ext href={SRC.cowork}>Blocked</Ext>.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Warum nicht einfach nachfragen lassen? Weil nachts niemand
              antwortet. Eine geplante Aufgabe{" "}
              <Ext href={SRC.schedule}>
                wartet dann oder endet ohne das Werkzeug
              </Ext>
              . Bauen Sie den Ablauf deshalb so, dass er bei einem Entwurf
              aufhört.
            </Typo.Paragraph>

            <Typo.H3>5. Testen, dann den Zeitplan setzen</Typo.H3>
            <Typo.Paragraph>
              Prüfen Sie den Skill zuerst an drei bis fünf echten Fällen, darunter
              ein schwieriger, etwa ein Angebot ohne Datum. Stimmt das Ergebnis,
              kommt der Zeitplan:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Neue Oberfläche:</strong> Beschreiben Sie Aufgabe und
                Termin im Gespräch, etwa „Jeden Montag um 7 Uhr“. Claude schlägt
                Name, Zeitplan und Anweisung vor, Sie bestätigen mit{" "}
                <strong>Schedule</strong>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Oberfläche mit Cowork-Auswahl:</strong> Klicken Sie links
                auf <strong>Scheduled</strong> und dann auf{" "}
                <strong>New task</strong>. Möglich sind{" "}
                <Ext href={SRC.schedule}>
                  stündlich, täglich, werktags, wöchentlich oder auf Abruf
                </Ext>
                . Hier wählen Sie auch das Modell.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Geplante Aufgaben laufen in der Cloud, auch wenn Ihr Rechner aus
              ist. Die Ausnahme: Wählen Sie einen Ordner auf Ihrem Computer,{" "}
              <Ext href={SRC.schedule}>
                muss er wach und Claude Desktop geöffnet sein
              </Ext>
              . Bei Enterprise muss die Cloud erst{" "}
              <Ext href={SRC.team}>freigeschaltet</Ext> sein. Lesen Sie in den
              ersten vier Wochen jedes Ergebnis. Was Sie
              korrigieren, gehört zurück in den Skill.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="aufgaben">
              Welche Aufgaben eignen sich für den Anfang?
            </Typo.H2>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Stufe</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Beispiele</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Warum</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {TASKS.map(([level, examples, reason]) => (
                  <DataTable.Row key={level}>
                    <DataTable.Cell bold>{level}</DataTable.Cell>
                    <DataTable.Cell>{examples}</DataTable.Cell>
                    <DataTable.Cell>{reason}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Das deckt sich mit dem Rat von Anthropic: mit Zusammenfassungen
              anfangen und{" "}
              <Ext href={SRC.safety}>
                keine Aufgaben planen, die sensible Dateien öffnen, in Ihrem
                Namen schreiben oder etwas kaufen
              </Ext>
              . Weitere Beispiele aus der Praxis finden Sie bei unseren{" "}
              <Link href="/managed-claude/use-cases" className={linkClass}>
                Use Cases für Claude Agenten
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="daten">
              Wo läuft der Agent, und wo liegen Ihre Daten?
            </Typo.H2>
            <Typo.Paragraph>
              Diese Frage gehört vor den ersten Konnektor. Ein Agent liest
              mehr als ein Chat, oft ganze Ordner und Postfächer. Für
              Unternehmen in Deutschland gibt es im Kern zwei Betriebsarten:
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-agenten-einrichten/betrieb.png"
              alt="Zwei Betriebsarten für Claude Agenten: Cowork in der Cloud läuft bei Anthropic mit Speicherung in den USA und auch bei ausgeschaltetem Rechner, Claude Desktop über AWS Bedrock verarbeitet je nach Einstellung innerhalb der EU und braucht einen wachen Rechner"
              width={1200}
              height={675}
            />
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Punkt</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Cowork in der Cloud</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Claude Desktop über AWS Bedrock
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {LOCATIONS.map(([topic, cloud, bedrock]) => (
                  <DataTable.Row key={topic}>
                    <DataTable.Cell bold>{topic}</DataTable.Cell>
                    <DataTable.Cell>{cloud}</DataTable.Cell>
                    <DataTable.Cell>{bedrock}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Quellen: Anthropic zu{" "}
              <Ext href={SRC.servers}>Serverstandorten</Ext>,{" "}
              <Ext href={SRC.overview3p}>Claude Desktop über Drittanbieter</Ext>{" "}
              und dem <Ext href={SRC.features3p}>Funktionsvergleich</Ext>.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Projekte, Skills, Konnektoren und Zeitpläne gibt es also auch über
              Bedrock. Verpasst der Rechner einen Termin, holt Claude den{" "}
              <Ext href={SRC.schedule3p}>letzten verpassten Lauf nach</Ext>,
              sobald er wieder wach ist. Für die EU wählt man ein passendes
              Profil: Bei <Ext href={SRC.opus55}>Opus 5.5</Ext> verteilt AWS die
              Anfragen dann auf mehrere EU-Regionen, darunter Frankfurt. Lassen
              Sie in der <Ext href={SRC.bedrock3p}>Modellliste</Ext> nur Profile
              für die EU zu, sonst können auch globale Profile zur Auswahl
              stehen.
            </Typo.Paragraph>
            <Typo.H3>Kanzleien und andere Berufsgeheimnisträger</Typo.H3>
            <Typo.Paragraph>
              Nach <Ext href={SRC.stgb}>§ 203 StGB</Ext> dürfen
              Berufsgeheimnisträger Geheimnisse gegenüber mitwirkenden
              Dienstleistern offenbaren, soweit das erforderlich ist, um deren
              Leistung in Anspruch zu nehmen. Sie müssen außerdem dafür sorgen,
              dass diese zur Geheimhaltung verpflichtet werden.
              Ein Agent mit Zugriff auf das ganze Postfach passt dazu schlecht.
              Klären Sie Verträge und Zugriffe vorher. Das ist eine Einordnung,
              keine Rechtsberatung. Mehr steht unter{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude Datenschutz
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="rechte">
              Rechte und Kontrolle: Was Verantwortliche einstellen sollten
            </Typo.H2>
            <Typo.Paragraph>
              Ein Agent, der fremde Inhalte liest, kann auf fremde Anweisungen
              hereinfallen. In einer E-Mail kann versteckt stehen, Claude solle
              Daten weiterleiten. Das heißt Prompt Injection. Anthropic hat
              Schutzschichten eingebaut, nennt das Risiko aber{" "}
              <Ext href={SRC.safety}>weiterhin nicht null</Ext>. Der beste Schutz
              ist, dass der Agent gar nichts Schlimmes tun kann.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Modus bewusst wählen:</strong> Bei „Manual“ fragt Claude
                nach, bei „Auto“ prüft eine Automatik
                die meisten Aktionen und{" "}
                <Ext href={SRC.cowork}>kann riskante übersehen</Ext>. Auto wird
                bei Pro, Max, Ultra und Team gerade zum Standard. „Skip“ prüft
                nichts und hat im Unternehmen nichts verloren.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Vorsicht mit „Always allow“:</strong> So freigegebene
                Werkzeuge laufen auch im Modus Auto ohne Prüfung, außer der
                Konnektor kennzeichnet sie als zerstörend, etwa weil sie Daten
                löschen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Lücke bei Zeitplänen kennen:</strong> In Team und
                Enterprise ist die Dauerfreigabe für schreibende Werkzeuge ab
                Werk gesperrt. Für geplante Aufgaben{" "}
                <Ext href={SRC.team}>gilt diese Sperre nicht</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Cloud entscheiden:</strong> Sitzungen in der Cloud sind{" "}
                <Ext href={SRC.team}>bei Team ab Werk an, bei Enterprise aus</Ext>
                . Legen Sie den Schalter fest, bevor das Team startet.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Einen Verantwortlichen benennen:</strong> Jeder Agent
                braucht eine Person, die Ergebnisse liest und ihn abschaltet,
                wenn er nicht mehr gebraucht wird.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="team">Vom eigenen Agenten zum Agenten fürs Team</Typo.H2>
            <Typo.Paragraph>
              Läuft der Agent bei einer Person gut, wollen ihn meist auch andere.
              Kopieren Sie dann keine Anweisungen per E-Mail herum. Mit Team und
              Enterprise lassen sich{" "}
              <Ext href={SRC.projects}>Projekte mit Kollegen teilen</Ext>, zum
              Ansehen oder zum Bearbeiten. Das gilt nicht für die neue Version
              der Projekte, die noch in der Beta ist. Was sie anders macht,
              erklärt der Beitrag zu{" "}
              <Link href="/blog/claude-projects" className={linkClass}>
                Claude Projects
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für ganze Abteilungen eignen sich Plugins. Ein Plugin{" "}
              <Ext href={SRC.plugins}>
                bündelt Skills, Konnektoren und Subagenten
              </Ext>{" "}
              in einem Paket. Ihre IT kann es{" "}
              <Ext href={SRC.team}>
                zur Auswahl stellen, vorinstallieren oder verpflichtend machen
              </Ext>
              . So arbeiten alle mit derselben geprüften Version.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kosten">Was kostet ein Claude Agent?</Typo.H2>
            <Typo.Paragraph>
              Für den Agenten selbst zahlen Sie nichts extra, er steckt im Plan.
              Die <Ext href={SRC.pricing}>Listenpreise von Anthropic</Ext> ohne
              Steuern, Stand 28. Dezember 2026:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Pro:</strong> 20 US-Dollar im Monat, bei jährlicher
                Zahlung 17 US-Dollar, für eine Person.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Team:</strong> 25 US-Dollar je Platz und Monat, bei
                jährlicher Zahlung 20 US-Dollar, für 2 bis 150 Personen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Enterprise:</strong> 20 US-Dollar je Platz und Monat plus
                Verbrauch, mindestens 20 Plätze, jährliche Zahlung.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Für Firmendaten ist Team die Untergrenze. Dort werden Ihre Inhalte
              laut <Ext href={SRC.pricing}>Preisseite</Ext> ab Werk nicht zum
              Training genutzt, bei Pro müssen Sie das selbst abschalten.
              Rechnen Sie außerdem mit mehr Verbrauch:{" "}
              <Ext href={SRC.cowork}>Mehrstufige Aufgaben</Ext> belasten das
              Kontingent stärker als eine kurze Frage.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Beim Weg über AWS zahlen Sie den Verbrauch statt fester Plätze. Wir
              betreiben dafür das Private Claude AI Gateway in Frankfurt: 1.500
              Euro Einrichtung einmalig, keine Lizenz pro Kopf, eine Woche bis
              startklar. Details stehen unter{" "}
              <Link href="/managed-claude/claude-app" className={linkClass}>
                Claude App für Unternehmen
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Agenten, die ohne geöffnete App nach Zeitplan laufen, zeigen wir unter{" "}
              <Link href="/managed-claude/integrationen/agenten" className={linkClass}>
                Managed Agenten im AI Gateway
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="grenzen">Wann reicht der Weg ohne Code nicht?</Typo.H2>
            <Typo.Paragraph>
              Cowork passt für Aufgaben, die eine Person anstößt oder die nach
              Kalender laufen. Bei drei Anforderungen wird es eng:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Der Agent soll auf Ereignisse reagieren, etwa auf jede
                eingehende Bestellung.
              </Typo.ListItem>
              <Typo.ListItem>
                Er soll in Ihre eigene Software oder Ihr ERP eingebaut werden.
              </Typo.ListItem>
              <Typo.ListItem>
                Er soll ohne einen angemeldeten Benutzer laufen, mit eigenem
                Protokoll und eigener Überwachung.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Dann ist ein programmierter Agent die bessere Wahl. Wie das
              aussieht, zeigt unser{" "}
              <Link href="/blog/claude-agent-sdk" className={linkClass}>
                Tutorial zum Claude Agent SDK
              </Link>
              . Der Versuch ohne Code lohnt sich trotzdem zuerst: Er zeigt, ob
              der Ablauf klar genug beschrieben ist.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Noch ein Hinweis: Anthropic bewirbt mit Claude Duet einen
              Assistenten, der von sich aus arbeitet. Für Konten, die im
              Europäischen Wirtschaftsraum abgerechnet werden, ist er{" "}
              <Ext href={SRC.duet}>noch nicht verfügbar</Ext>, also auch nicht in
              Deutschland.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zu Claude Agenten"
              faqs={[
                {
                  question: "Kann man in Claude Agenten erstellen?",
                  answer:
                    "Ja. Ohne Programmieren geht es mit Claude Cowork: Projekt anlegen, Ablauf als Skill sichern, Programme verbinden und einen Zeitplan setzen. Entwickler bauen Agenten mit Claude Code, dem Agent SDK oder Managed Agents.",
                },
                {
                  question: "Wie erstelle ich einen KI-Agenten mit Claude?",
                  answer:
                    "Beginnen Sie mit einer Aufgabe, die jede Woche anfällt und nur Lesen erfordert. Erledigen Sie sie einmal gemeinsam mit Claude, lassen Sie daraus einen Skill bauen und testen Sie ihn an drei bis fünf echten Fällen. Danach planen Sie die Aufgabe ein.",
                },
                {
                  question: "Muss mein Rechner für einen Claude Agenten laufen?",
                  answer:
                    "In der Cloud nicht. Geplante Aufgaben laufen dort auch bei ausgeschaltetem Rechner. Greift die Aufgabe auf einen lokalen Ordner zu oder nutzen Sie Claude Desktop über AWS Bedrock, muss der Rechner wach und die App geöffnet sein.",
                },
                {
                  question:
                    "Was ist der Unterschied zwischen Claude Chat und Cowork?",
                  answer:
                    "Der Chat beantwortet Fragen Schritt für Schritt. Cowork übernimmt ganze Aufgaben, arbeitet sie selbstständig ab und liefert fertige Dateien. Anthropic führt beide gerade zu einer Oberfläche zusammen, in der Claude selbst entscheidet, was nötig ist.",
                },
                {
                  question: "Was kostet ein Claude Agent?",
                  answer:
                    "Der Agent kostet nichts extra, er steckt im bezahlten Plan. Pro kostet 20 US-Dollar im Monat, Team 25 US-Dollar je Platz und Monat, bei jährlicher Zahlung jeweils weniger. Preise ohne Steuern, Stand 28. Dezember 2026.",
                },
              ]}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie haben eine Aufgabe im Kopf und wollen wissen, ob sie sich für
              einen Claude Agenten eignet und welche Betriebsart zu Ihren Daten
              passt? Wir gehen das mit Ihnen durch.{" "}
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
          <BlogLayout.NavigationItem idLink="wege">
            Vier Wege
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bausteine">
            Fünf Bausteine
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="anleitung">
            Anleitung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="aufgaben">
            Geeignete Aufgaben
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="daten">
            Ort der Daten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="rechte">
            Rechte und Kontrolle
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="team">
            Agent fürs Team
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kosten">
            Kosten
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

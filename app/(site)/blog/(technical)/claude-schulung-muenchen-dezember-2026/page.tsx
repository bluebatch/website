import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { BlogTagId } from "@/lib/blog-tags";
import type { BlogMeta } from "@/lib/meta-custom";
import type { RewriteSiteConfig } from "@/lib/get-rewrites";
import Link from "next/link";
import Typo from "@/components/ui/typo";
import GeoSummary from "@/components/ui/geo-summary";
import { FaqContainer } from "@/components/ui/faqs";
import {
  BlogImage,
  Separator,
  BlogLayout,
  BlogHero,
} from "@/components/blog";

// Erst unter /blog/claude-schulung veröffentlicht und so geteilt. Der Slug
// trägt jetzt Ort und Monat, weil weitere Schulungsberichte folgen.
export const rewriteSiteConfig: RewriteSiteConfig = {
  legacyRedirects: ["/blog/claude-schulung"],
  rewrites: [],
};

export const metaCustom: BlogMeta = {
  slug: "claude-schulung-muenchen-dezember-2026",
  author: "Max Hänsel",
  date: "2026-12-01",
  image: "/blog/claude-schulung-muenchen-dezember-2026/claude-schulung-dezember-2026.jpg",
  tags: ["ki"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Schulung in München mit rund 15 Teilnehmern: Claude, Cowork, Skills, Routinen und Konnektoren, dann Business-Gruppe und Coaching zu Claude Code.";

export const metadata: Metadata = {
  title: "Claude Schulung in München: Business- und Coder-Gruppe | Bluebatch",
  description,
  openGraph: {
    title:
      "Claude Schulung in München: Was eine Business- und eine Coder-Gruppe an einem Tag gelernt haben",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-schulung-muenchen-dezember-2026/claude-schulung-dezember-2026.jpg",
        width: 1600,
        height: 901,
        alt: "Teilnehmer der Claude Schulung in München arbeiten an Laptops, vorne Max Hänsel von Bluebatch",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-schulung-muenchen-dezember-2026",
  },
};

const linkClass = "text-primary-600 hover:underline";

function Zitat({ children }: { children: ReactNode }) {
  return (
    <figure className="my-6 rounded-r-lg border-l-4 border-primary-500 bg-primary-50 px-6 py-5">
      <blockquote className="text-lg leading-relaxed text-gray-800 italic">
        „{children}“
      </blockquote>
      <figcaption className="mt-3 text-sm font-medium text-gray-500">
        Teilnehmer der Claude Schulung
      </figcaption>
    </figure>
  );
}

const BAUSTEINE = [
  {
    name: "Claude",
    text: "Chat, Modelle und Projekte: wie man Claude eine Aufgabe gibt und was im Hintergrund passiert.",
  },
  {
    name: "Cowork",
    text: "Claude arbeitet direkt mit Dateien und Ordnern auf dem Rechner und legt Ergebnisse dort ab.",
  },
  {
    name: "Skills",
    text: "Vorgaben, Vorlagen und Arbeitsweisen, die Claude bei jeder passenden Aufgabe von selbst nutzt.",
  },
  {
    name: "Routinen",
    text: "Aufgaben, die Claude zu festen Zeiten selbst startet, etwa ein Bericht jeden Montagmorgen.",
  },
  {
    name: "Konnektoren",
    text: "Die Verbindung zu Postfach, Kalender, Ablage und Fachsoftware, damit Claude mit echten Daten arbeitet.",
  },
  {
    name: "Einrichtung",
    text: "Was einmal eingestellt werden muss, von der Anmeldung bis zu den Freigaben für Ordner und Konnektoren.",
  },
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Schulung in München: Was eine Business- und eine Coder-Gruppe
          an einem Tag gelernt haben
        </BlogHero.Headline>

        <GeoSummary>
          Am 1. Dezember 2026 hat Bluebatch in München eine Claude Schulung für
          rund 15 Teilnehmer gegeben. Alle lernten Claude, Cowork, Skills,
          Routinen, Konnektoren und die Einrichtung kennen. Danach arbeiteten
          etwa 10 Teilnehmer in der Business-Gruppe an Aufgaben aus dem
          Büroalltag, etwa 5 in der Coder-Gruppe mit Claude Code am eigenen
          Code.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>5 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-01">1. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-schulung-muenchen-dezember-2026/claude-schulung-dezember-2026.jpg"
          alt="Teilnehmer der Claude Schulung in München arbeiten an Laptops, vorne Max Hänsel von Bluebatch"
          width={1600}
          height={901}
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="schulungstag">Wieder ein Schulungstag</Typo.H2>
            <Typo.Paragraph>
              Heute hatten wir wieder eine Claude Schulung, diesmal in
              München und mit rund 15 Teilnehmern. Volle Tische,
              offene Laptops, und auf dem Bildschirm lief die Uhr für die
              nächste Fallarbeit. Das ist unser Format: wenig Folien, viel
              Arbeiten am eigenen Rechner, und jedes Ergebnis landet als fertige
              Datei im Ordner.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Gearbeitet haben wir in zwei Gruppen. Eine Business-Gruppe mit
              etwa 10 Leuten, die mit Claude Mails, Angebote, Berichte und
              Recherchen erledigen wollen. Und eine Coder-Gruppe mit etwa 5
              Leuten, die selbst programmieren. Die Grundlagen waren für beide gleich,
              die Tiefe danach nicht.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="inhalte">Was wir geschult haben</Typo.H2>
            <Typo.Paragraph>
              Geschult haben wir die Grundlagen, die jeder kennen sollte, der
              Claude im Unternehmen nutzt. Und zwar nicht nur, was die
              einzelnen Funktionen tun, sondern auch, wie man sie einrichtet und
              zusammen einsetzt:
            </Typo.Paragraph>
            <Typo.List>
              {BAUSTEINE.map(({ name, text }) => (
                <Typo.ListItem key={name}>
                  <strong>{name}:</strong> {text}
                </Typo.ListItem>
              ))}
            </Typo.List>
            <Typo.Paragraph>
              Einzeln wirkt jeder Baustein klein. Spannend wird es, wenn sie
              zusammenkommen: Ein Skill gibt vor, wie gearbeitet wird, die
              Konnektoren liefern die Daten, eine Routine startet die Aufgabe,
              und am Ende liegt das Ergebnis als Datei bereit. Wie das bei
              Skills im Detail aussieht, steht in unserem Beitrag zu{" "}
              <Link href="/blog/claude-skills" className={linkClass}>
                Claude Skills
              </Link>
              .
            </Typo.Paragraph>

            <BlogImage
              src="/blog/claude-schulung-muenchen-dezember-2026/bausteine.png"
              alt="Diagramm: Eine klar formulierte Aufgabe geht an Claude im Chat oder in Cowork. Skills geben vor, wie gearbeitet wird, Konnektoren liefern die Daten, Routinen starten zu festen Zeiten. Ergebnis ist eine fertige Datei im Ordner Ergebnisse."
              width={1200}
              height={675}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="zwei-gruppen">Zwei Gruppen, zwei Tiefen</Typo.H2>
            <Typo.Paragraph>
              Wer programmiert, stellt andere Fragen als jemand, der Angebote
              schreibt. Deshalb haben wir nach dem gemeinsamen Start geteilt.
            </Typo.Paragraph>

            <Typo.H3>Die Business-Gruppe</Typo.H3>
            <Typo.Paragraph>
              Hier ging es um Business-Themen und darum, wie man mit Claude im
              Alltag arbeitet. Wie formuliere ich eine Aufgabe so, dass am Ende
              ein brauchbares Ergebnis herauskommt? Wie arbeite ich in Cowork
              mit meinen eigenen Dokumenten? Und welche Aufgaben kommen so oft
              wieder, dass sich ein eigener Skill lohnt?
            </Typo.Paragraph>

            <Typo.H3>Die Coder-Gruppe</Typo.H3>
            <Typo.Paragraph>
              Für alle, die programmieren, gab es eine intensive Schulung und
              ein Coaching direkt am eigenen Code. Im Mittelpunkt stand Claude
              Code: Projekte aufsetzen, Systeme über Konnektoren und MCP
              verbinden, Skripte und Automatisierungen bauen. Wer tiefer
              einsteigen will, findet die Grundlagen in unserem{" "}
              <Link href="/blog/claude-code-tutorial" className={linkClass}>
                Claude Code Tutorial
              </Link>
              .
            </Typo.Paragraph>

            <BlogImage
              src="/blog/claude-schulung-muenchen-dezember-2026/zwei-gruppen.png"
              alt="Diagramm: Gemeinsamer Start mit Claude, Cowork, Skills, Routinen, Konnektoren und Einrichtung, danach Aufteilung in eine Business-Gruppe mit etwa 10 und eine Coder-Gruppe mit etwa 5 Personen, jeweils mit eigenen Schwerpunkten"
              width={1200}
              height={675}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="stimmen">Was die Teilnehmer mitgenommen haben</Typo.H2>
            <Typo.Paragraph>
              Am Ende des Tages haben wir gefragt, was hängen geblieben ist.
              Drei Antworten, die zeigen, wo bei den meisten der Knoten
              platzt:
            </Typo.Paragraph>

            <Zitat>
              Ich habe gar nicht gewusst, was Claude Code bzw. Claude alles
              kann. Ich habe es bis jetzt nur als Chat benutzt, aber diese tiefe
              Integration und Verbindung von mehreren Systemen war mir bis jetzt
              nicht klar.
            </Zitat>

            <Zitat>
              Ich konnte meine Ziele erreichen, und gerade das Verständnis, wie
              man mit Claude interagiert, hat sich nochmal geschärft. Wie ich
              Probleme formuliere und am Ende eine Lösung herauskommt, ergibt
              jetzt viel mehr Sinn. Gerade auch in der Kombination mit mehreren
              Systemen und wie ich da mein Ziel erreiche.
            </Zitat>

            <Zitat>
              Ich habe jetzt nicht mehr so viele Sorgen, weil ich tiefer
              verstehe, was Claude eigentlich macht. Am Anfang hat sich alles
              sehr wie Magie angefühlt, weil einfach Dinge passiert sind. Aber
              ein Verständnis dafür zu bekommen, wie man das steuert, nimmt
              einem auch die Angst.
            </Zitat>

            <BlogImage
              src="/blog/claude-schulung-muenchen-dezember-2026/max-in-der-schulung.jpg"
              alt="Max Hänsel von Bluebatch im Schulungsraum, hinter ihm arbeiten Teilnehmer an ihren Laptops"
              caption="Fallarbeit: Jeder arbeitet am eigenen Rechner, das Ergebnis landet als fertige Datei im Ordner."
              size="md"
              width={900}
              height={1125}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="erkenntnisse">Was wir daraus mitnehmen</Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                <strong>Die meisten kennen Claude nur als Chat.</strong> Der
                größte Aha-Moment kommt, wenn Claude zum ersten Mal mit dem
                eigenen Postfach, den eigenen Ordnern oder dem eigenen Code
                arbeitet. Deshalb zeigen wir Konnektoren und Cowork früh, nicht
                erst am Ende.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gute Ergebnisse beginnen bei der Aufgabe.</strong> Wer
                Ziel, Material und gewünschtes Ergebnis klar benennt, bekommt
                eine brauchbare Lösung. Das lernt man am schnellsten an eigenen
                Fällen, nicht an Beispielen von anderen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Verstehen nimmt die Angst.</strong> Solange Claude wie
                Magie wirkt, bleibt Unsicherheit. Wer weiß, welche Daten Claude
                sieht, was ein Skill vorgibt und wo man freigibt, arbeitet
                entspannter und kontrollierter. Das ist auch der Kern der
                KI-Kompetenz, die Art. 4 des EU AI Act von Unternehmen
                verlangt.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Was lernt man in einer Claude Schulung?",
                  answer:
                    "In unserer Claude Schulung lernen alle Teilnehmer Claude, Cowork, Skills, Routinen und Konnektoren kennen, und wie man sie einrichtet. Danach arbeiten sie an eigenen Aufgaben, getrennt nach Business-Themen oder Programmierung mit Claude Code.",
                },
                {
                  question: "Brauche ich Programmierkenntnisse für die Claude Schulung?",
                  answer:
                    "Nein. Die Business-Gruppe arbeitet ohne Code an Mails, Dokumenten, Recherchen und Berichten. Die Coder-Gruppe richtet sich an alle, die selbst programmieren und Claude Code im eigenen Projekt einsetzen wollen.",
                },
                {
                  question: "Wie groß sind die Gruppen in der Claude Schulung?",
                  answer:
                    "In der Schulung am 1. Dezember 2026 in München waren rund 15 Teilnehmer: etwa 10 in der Business-Gruppe und etwa 5 in der Coder-Gruppe. So blieb in der Coder-Gruppe Zeit für ein Coaching direkt am Code jedes Einzelnen.",
                },
                {
                  question: "Ist eine Claude Schulung für Mitarbeiter Pflicht?",
                  answer:
                    "Seit Februar 2025 verlangt Art. 4 des EU AI Act, dass Unternehmen für ausreichende KI-Kompetenz ihrer Mitarbeiter sorgen, wenn sie KI-Systeme wie Claude einsetzen. Eine Schulung ist der einfachste Weg, das nachzuweisen.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zur Claude Schulung
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Ihr Team in Claude schulen, mit Ihren eigenen Fällen
              und auf Wunsch getrennt nach Business und Entwicklung? Unser{" "}
              <Link href="/managed-claude/coaching" className={linkClass}>
                Coaching
              </Link>{" "}
              enthält die Schulung und die KI-Kompetenzschulung nach Art. 4 EU
              AI Act mit Zertifikat. Wie Claude vorher bei Ihnen eingerichtet
              wird, zeigt das{" "}
              <Link href="/managed-claude/onboarding" className={linkClass}>
                Onboarding
              </Link>
              . Oder{" "}
              <Link href="/contact" className={linkClass}>
                sprechen Sie uns direkt an
              </Link>
              .
            </Typo.Paragraph>
          </div>
        </BlogLayout.Content>

        <BlogLayout.Navigation>
          <BlogLayout.NavigationItem idLink="schulungstag">
            Wieder ein Schulungstag
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="inhalte">
            Was wir geschult haben
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="zwei-gruppen">
            Zwei Gruppen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="stimmen">
            Stimmen der Teilnehmer
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="erkenntnisse">
            Was wir mitnehmen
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

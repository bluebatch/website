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
  slug: "ki-schulungspflicht",
  author: "Max Hänsel",
  date: "2026-12-30",
  image: "/blog/ki-schulungspflicht/konzept.png",
  tags: ["ki", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "KI-Schulungspflicht nach Art. 4 KI-Verordnung: was seit dem 27. Juli 2026 gilt, ob ein Bußgeld droht und welcher Nachweis im Betrieb sinnvoll ist.";

const imageAlt =
  "KI-Schulungspflicht seit 27. Juli 2026: Maßnahmen bleiben Pflicht, ein bestimmtes Niveau, Zertifikat und Test sind nicht vorgeschrieben";

export const metadata: Metadata = {
  title: "KI-Schulungspflicht: Was seit Juli 2026 gilt | Bluebatch",
  description,
  openGraph: {
    title: "KI-Schulungspflicht: Was Artikel 4 seit Juli 2026 noch verlangt",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/ki-schulungspflicht/konzept.png",
        width: 1200,
        height: 675,
        alt: imageAlt,
      },
    ],
  },
  alternates: {
    canonical: "/blog/ki-schulungspflicht",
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
  art3: "https://www.buzer.de/3_KI-VO.htm",
  art4: "https://www.buzer.de/4_KI-VO.htm",
  art26: "https://www.buzer.de/26_KI-VO.htm",
  art99: "https://www.buzer.de/99_KI-VO.htm",
  anhang3: "https://www.buzer.de/III_KI-VO.htm",
  art113: "https://www.buzer.de/113_KI-VO.htm",
  omnibus: "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
  kimig2: "https://www.buzer.de/2_KI-MIG.htm",
  kimig15: "https://www.buzer.de/15_KI-MIG.htm",
  bgbl: "https://www.recht.bund.de/bgbl/1/2026/223/VO.html",
  faq: "https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers",
  bnetza:
    "https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/KI/7_Kompetenz/start.html",
  bnetzaPdf:
    "https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/KI/_functions/Hinweispapier.pdf?__blob=publicationFile&v=2",
  betrvg87: "https://www.buzer.de/87_BetrVG.htm",
  betrvg98: "https://www.buzer.de/98_BetrVG.htm",
  stgb: "https://dejure.org/gesetze/StGB/203.html",
};

const CHANGES = [
  [
    "Ihre Pflicht",
    "Maßnahmen ergreifen, um nach besten Kräften ein ausreichendes Maß an KI-Kompetenz sicherzustellen",
    "Maßnahmen ergreifen, um die Entwicklung der KI-Kompetenz zu unterstützen",
  ],
  [
    "Niveau je Person",
    "„Ausreichendes Maß“ als Ziel",
    "Muss ausdrücklich nicht garantiert werden",
  ],
  [
    "Hilfe vom Staat",
    "In Art. 4 nicht geregelt",
    "Kommission und Mitgliedstaaten unterstützen, vor allem kleine und mittlere Unternehmen",
  ],
];

const ROLES = [
  [
    "Alle, die KI für Texte und Recherche nutzen",
    "Grenzen der KI, erfundene Angaben erkennen, erlaubte Daten, Ansprechperson",
    "Kurze Einweisung plus eine Seite Regeln",
  ],
  [
    "Wer mit Kunden-, Mandanten- oder Personaldaten arbeitet",
    "Zusätzlich Datenschutz, Verschwiegenheit, Prüfung vor dem Versand",
    "Schulung an eigenen Fällen",
  ],
  [
    "Wer KI einrichtet oder Agenten Zugriff auf Systeme gibt",
    "Zusätzlich Rechte, Freigaben, Protokolle, Verhalten bei Fehlern",
    "Vertiefung am eingesetzten System",
  ],
  [
    "Geschäftsführung",
    "Rolle des Betriebs, Risiken je Anwendung, Zuständigkeiten",
    "Kurzes Gespräch mit Entscheidungen",
  ],
];

const RECORD = [
  ["Maßnahme", "Einweisung Claude für das Sekretariat, vor Ort", "Ja"],
  ["Inhalt und Dauer", "Grenzen, erlaubte Daten, Prüfpflicht, 60 Minuten", "Ja"],
  ["Teilnehmende", "Namen", "Ja"],
  ["Datum", "Tag der Einweisung", "Unsere Ergänzung"],
  ["KI-System und Zweck", "Claude, Entwürfe für Schreiben", "Unsere Ergänzung"],
  ["Nächste Auffrischung", "In zwölf Monaten oder bei neuem Werkzeug", "Unsere Ergänzung"],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          KI-Schulungspflicht: Was Artikel 4 seit Juli 2026 noch verlangt
        </BlogHero.Headline>

        <GeoSummary>
          Die KI-Schulungspflicht nach Art. 4 der KI-Verordnung gilt weiter, seit
          dem 27. Juli 2026 aber in milderer Form. Betriebe müssen die
          KI-Kompetenz ihres Personals mit Maßnahmen unterstützen, aber kein
          bestimmtes Niveau garantieren. Zertifikat und Test sind nicht
          vorgeschrieben, einen eigenen Bußgeldtatbestand gibt es in Deutschland
          nicht.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>7 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-30">30. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/ki-schulungspflicht/konzept.png"
          alt={imageAlt}
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung für Entscheider</Typo.H2>
            <Typo.Paragraph>
              Zur KI-Schulungspflicht kursieren zwei falsche Botschaften. Die eine
              lautet: Ohne Zertifikat drohen Millionenstrafen. Die andere: Die EU
              hat die Pflicht abgeschafft. Beides stimmt nicht. Das sollten Sie
              wissen:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Die Pflicht besteht.</strong> Wer KI im Betrieb einsetzt,
                muss etwas für die KI-Kompetenz seiner Leute tun.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Der Maßstab ist milder.</strong> Seit dem 27. Juli 2026
                zählt, dass Sie Maßnahmen ergreifen. Einen Wissensstand je Person
                müssen Sie nicht garantieren.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Die Form ist frei.</strong> Art. 4 verlangt Maßnahmen,
                aber{" "}
                <Ext href={SRC.faq}>keine bestimmte Schulung</Ext>. Auch
                Zertifikat, Test und KI-Beauftragter sind nicht vorgeschrieben.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Aufschreiben lohnt sich.</strong> Eine einfache Liste
                zeigt, dass Sie gehandelt haben.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Dieser Beitrag ordnet ein und ersetzt keine Rechtsberatung. Die
              Gesetzestexte haben wir am 30. Dezember 2026 gelesen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="aenderung">
              Was der Digital Omnibus an Artikel 4 geändert hat
            </Typo.H2>
            <Typo.Paragraph>
              Die Pflicht zur KI-Kompetenz gilt seit dem 2. Februar 2025. Mit der{" "}
              <Ext href={SRC.omnibus}>Verordnung (EU) 2026/1744</Ext>, dem Digital
              Omnibus zur KI, hat die EU den Artikel neu gefasst. Der{" "}
              <Ext href={SRC.art4}>neue Wortlaut von Art. 4</Ext> gilt seit dem
              27. Juli 2026.
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Punkt</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Bis 26. Juli 2026</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Seit 27. Juli 2026</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {CHANGES.map(([topic, before, after]) => (
                  <DataTable.Row key={topic}>
                    <DataTable.Cell bold>{topic}</DataTable.Cell>
                    <DataTable.Cell>{before}</DataTable.Cell>
                    <DataTable.Cell>{after}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Den Grund nennt die Verordnung in Erwägungsgrund 8: Strenge
              Vorgaben passen nicht zu jedem Betrieb und machen gerade kleineren
              Unternehmen zusätzliche Arbeit. Aus „sicherstellen“ wurde deshalb
              „unterstützen“. Nichts zu tun, ist weiterhin keine Option.
            </Typo.Paragraph>
            <Typo.H3>Woran Sie veraltete Unterlagen erkennen</Typo.H3>
            <Typo.Paragraph>
              Steht in einer Schulung oder einem Angebot noch, Sie müssten „ein
              ausreichendes Maß an KI-Kompetenz sicherstellen“, gibt der Text den
              alten Stand wieder. Das betrifft auch das{" "}
              <Ext href={SRC.bnetzaPdf}>Hinweispapier der Bundesnetzagentur</Ext> vom
              Juni 2025. Seine praktischen Tipps bleiben brauchbar, der zitierte
              Gesetzestext ist überholt. Auf ihrer{" "}
              <Ext href={SRC.bnetza}>Website</Ext> nennt die Behörde bereits den
              neuen Wortlaut.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="wen">Für wen gilt die KI-Schulungspflicht?</Typo.H2>
            <Typo.Paragraph>
              Für Anbieter und Betreiber von KI-Systemen. Betreiber ist, wer ein
              KI-System{" "}
              <Ext href={SRC.art3}>in eigener Verantwortung verwendet</Ext>, außer
              bei rein persönlicher, nicht beruflicher Nutzung. Eine Ausnahme für
              kleine Betriebe enthält Art. 4 nicht.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Ein eigenes KI-Projekt braucht es dafür nicht. Die EU-Kommission
              nennt in ihren <Ext href={SRC.faq}>Fragen und Antworten</Ext> den
              Fall, dass Beschäftigte mit ChatGPT Werbetexte schreiben oder
              übersetzen. Auch dann gilt Art. 4, und die Beschäftigten sollen die
              Risiken kennen, zum Beispiel erfundene Angaben. Für Claude, Copilot
              oder Gemini kann nach diesem Maßstab nichts anderes gelten.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Erfasst sind auch Personen, die in Ihrem Auftrag mit der KI arbeiten,
              etwa freie Mitarbeiter oder Dienstleister. Verpflichtet ist der
              Betrieb, nicht der einzelne Beschäftigte.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bussgeld">
              Droht ein Bußgeld, wenn Sie nicht schulen?
            </Typo.H2>
            <Typo.Paragraph>
              Nach heutigem Stand nicht allein wegen Art. 4. Zwei Vorschriften
              sind dafür entscheidend:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>EU-Recht:</strong> Die oft genannten 15 Millionen Euro
                (oder 3 Prozent des weltweiten Jahresumsatzes) stehen in <Ext href={SRC.art99}>Art. 99 Abs. 4 KI-Verordnung</Ext>
                . Dort sind die betroffenen Artikel einzeln aufgezählt. Art. 4 ist
                nicht dabei.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Deutsches Recht:</strong> Das{" "}
                <Ext href={SRC.bgbl}>
                  KI-Marktüberwachungs-und-Innovationsförderungs-Gesetz
                </Ext>{" "}
                (KI-MIG) gilt seit dem 29. Juli 2026. Sein{" "}
                <Ext href={SRC.kimig15}>§ 15</Ext> kennt Bußgelder bis 50.000
                Euro, aber ebenfalls nicht für Art. 4.
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Warum Sie das Thema trotzdem nicht liegen lassen sollten</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Es gibt eine Aufsicht.</strong> In der Regel ist{" "}
                <Ext href={SRC.kimig2}>die Bundesnetzagentur zuständig</Ext>. Laut{" "}
                <Ext href={SRC.faq}>EU-Kommission</Ext> überwachen die nationalen
                Behörden Art. 4 seit dem 2. August 2026. Die Kommission
                hält Strafen und andere Maßnahmen nach nationalem Recht grundsätzlich für möglich.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Im Schadensfall zählt, was Sie getan haben.</strong> Die{" "}
                <Ext href={SRC.bnetza}>Bundesnetzagentur</Ext> schreibt, fehlende
                KI-Kompetenz könne als Verletzung der Sorgfaltspflicht gelten,
                besonders wenn dadurch ein Schaden entsteht.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Für Hochrisiko-KI gilt mehr.</strong> Wer solche Systeme
                einsetzt, muss die Aufsicht Menschen mit{" "}
                <Ext href={SRC.art26}>
                  der nötigen Kompetenz, Ausbildung und Befugnis
                </Ext>{" "}
                übertragen. Verstöße gegen Art. 26 stehen im Bußgeldkatalog.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Zur Hochrisiko-KI zählen nach{" "}
              <Ext href={SRC.anhang3}>Anhang III Nr. 4 KI-Verordnung</Ext> zum Beispiel Systeme,
              die Bewerbungen filtern oder Bewerber bewerten sollen. Diese Pflichten greifen{" "}
              <Ext href={SRC.art113}>ab dem 2. Dezember 2027</Ext>. Wer KI in der
              Personalauswahl plant, sollte die Schulung gleich darauf ausrichten.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="inhalte">Was Ihre Mitarbeiter wissen sollten</Typo.H2>
            <Typo.Paragraph>
              Einen festen Lehrplan gibt es nicht. Die Kommission empfiehlt,{" "}
              <Ext href={SRC.faq}>vier Fragen</Ext> zu klären: Verstehen die Leute,
              was KI ist und welche KI im Haus läuft? Entwickeln Sie KI oder nutzen
              Sie sie nur? Welche Risiken hat das eingesetzte System? Und was
              wissen die Beteiligten schon?
            </Typo.Paragraph>
            <Typo.Paragraph>
              Nur auf die Bedienungsanleitung zu verweisen, kann nach Ansicht
              der Kommission oft wirkungslos sein. Unterschiedlich tiefe Schulungen sind
              dagegen erlaubt. So würden wir aufteilen:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Gruppe</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Themen</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Format</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {ROLES.map(([group, topics, format]) => (
                  <DataTable.Row key={group}>
                    <DataTable.Cell bold>{group}</DataTable.Cell>
                    <DataTable.Cell>{topics}</DataTable.Cell>
                    <DataTable.Cell>{format}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Die Aufteilung ist unsere Empfehlung, keine gesetzliche Vorgabe. Nutzt
              ein kleiner Betrieb KI nur für einfache Texte ohne vertrauliche Daten,
              kann nach unserer Einschätzung die erste Zeile reichen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="umsetzen">
              KI-Schulungspflicht umsetzen: fünf Schritte
            </Typo.H2>
            <BlogImage
              src="/blog/ki-schulungspflicht/schritte.png"
              alt="KI-Schulungspflicht in fünf Schritten: erfassen, Risiken einordnen, Regeln festlegen, schulen, festhalten und auffrischen"
              width={1200}
              height={675}
            />
            <Typo.H3>1. Erfassen, was wirklich genutzt wird</Typo.H3>
            <Typo.Paragraph>
              Fragen Sie jede Abteilung nach ihren KI-Werkzeugen, auch nach privaten
              Konten. Fragen Sie ohne Vorwurf, sonst erfahren Sie nur die Hälfte.
            </Typo.Paragraph>
            <Typo.H3>2. Risiken je Anwendung einordnen</Typo.H3>
            <Typo.Paragraph>
              Ein Entwurf für eine Einladung ist etwas anderes als die Auswertung
              von Personalakten. Notieren Sie je Werkzeug, welche Daten hineinkommen
              und wer das Ergebnis prüft.
            </Typo.Paragraph>
            <Typo.H3>3. Regeln auf eine Seite schreiben</Typo.H3>
            <Typo.Paragraph>
              Welche Werkzeuge sind erlaubt? Welche Daten dürfen hinein, welche
              nicht? Wen fragt man? Eine Seite, die jeder liest, hilft mehr als ein
              langes Dokument im Ordner.
            </Typo.Paragraph>
            <Typo.H3>4. An echten Fällen schulen</Typo.H3>
            <Typo.Paragraph>
              Zeigen Sie eine gute Antwort und eine falsche aus dem eigenen Alltag.
              Wer einmal eine erfundene Fundstelle selbst entdeckt hat, prüft beim
              nächsten Mal genauer.
            </Typo.Paragraph>
            <Typo.H3>5. Festhalten und auffrischen</Typo.H3>
            <Typo.Paragraph>
              Die Bundesnetzagentur versteht KI-Kompetenz als{" "}
              <Ext href={SRC.bnetza}>fortlaufenden Prozess</Ext>. Gute Anlässe für
              eine Auffrischung sind ein neues Werkzeug, eine neue Aufgabe und neue
              Kollegen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="nachweis">
              Welcher Nachweis reicht: Muster für Ihre Ablage
            </Typo.H2>
            <Typo.Paragraph>
              Die Kommission schreibt klar: Ein Zertifikat ist{" "}
              <Ext href={SRC.faq}>nicht nötig</Ext>, Betriebe können intern
              festhalten, was sie getan haben. Auch das Wissen der Beschäftigten
              müssen Sie nicht messen. Die Bundesnetzagentur empfiehlt, Art, Inhalt,
              Umfang und Teilnehmende{" "}
              <Ext href={SRC.bnetza}>zu dokumentieren</Ext>. Eine Tabelle wie diese
              genügt als Anfang:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Feld</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Beispiel</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Von der Bundesnetzagentur empfohlen
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {RECORD.map(([field, example, source]) => (
                  <DataTable.Row key={field}>
                    <DataTable.Cell bold>{field}</DataTable.Cell>
                    <DataTable.Cell>{example}</DataTable.Cell>
                    <DataTable.Cell>{source}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Legen Sie die Schulungsunterlagen und die Regeln mit Datum dazu. Eine
              amtliche Bestätigung, dass eine bestimmte Form der Dokumentation
              genügt, haben wir bei Kommission und Bundesnetzagentur nicht gefunden.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kanzleien">
              Was Kanzleien und Betriebe mit Betriebsrat zusätzlich beachten
            </Typo.H2>
            <Typo.Paragraph>
              <strong>Kanzleien:</strong> Hier geht es nicht nur um Art. 4. Wer ein
              Mandatsgeheimnis unbefugt offenbart, kann sich nach{" "}
              <Ext href={SRC.stgb}>§ 203 StGB</Ext> strafbar machen. Ihr Team muss
              deshalb wissen, in welches Werkzeug Mandantendaten dürfen und in
              welches nicht. Welche Verträge Sie dafür brauchen, zeigt der Beitrag
              zum{" "}
              <Link href="/blog/claude-avv" className={linkClass}>
                Claude AVV
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              <strong>Betriebsrat:</strong> Er bestimmt mit, wie Maßnahmen der
              betrieblichen Berufsbildung{" "}
              <Ext href={SRC.betrvg98}>durchgeführt werden</Ext>. Das
              gilt entsprechend für sonstige Bildungsmaßnahmen im Betrieb (§ 98 Abs.
              1 und 6 BetrVG). Eine KI-Schulung kann also auch dann darunter
              fallen, wenn sie keine Berufsbildung ist. Mitbestimmt ist
              auch Technik, die dazu bestimmt ist,{" "}
              <Ext href={SRC.betrvg87}>Verhalten oder Leistung zu überwachen</Ext>{" "}
              (§ 87 Abs. 1 Nr. 6 BetrVG). Sprechen Sie deshalb früh miteinander.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bluebatch">Wie wir das bei Claude lösen</Typo.H2>
            <Typo.Paragraph>
              Wir verkaufen selbst Schulungen, deshalb ganz offen: Unser Zertifikat
              ist ein Schulungsnachweis für Ihre Ablage, kein amtliches Dokument und
              keine gesetzliche Pflicht. Der Nutzen liegt in der Schulung. Ihr Team
              lernt Claude an eigenen Fällen, dazu Grenzen, Umgang mit vertraulichen
              Daten und Prüfung der Ergebnisse. Am Ende haben Sie eine
              Teilnehmerliste. Was enthalten ist, steht unter{" "}
              <Link href="/managed-claude/coaching" className={linkClass}>
                KI-Schulung und Coaching
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Schulung allein löst aber nicht alles. Regeln halten besser, wenn die
              Technik sie stützt, etwa mit Firmenkonten statt privater Zugänge. Wie
              Sie Rollen und Freigaben festlegen, lesen Sie unter{" "}
              <Link
                href="/managed-claude/governance-compliance"
                className={linkClass}
              >
                Governance und Compliance
              </Link>
              . Den Datenschutz behandelt der Beitrag{" "}
              <Link href="/blog/ki-datenschutz" className={linkClass}>
                KI und Datenschutz
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zur KI-Schulungspflicht"
              faqs={[
                {
                  question: "Ist ein KI-Führerschein Pflicht?",
                  answer:
                    "Nein. Die KI-Verordnung kennt keinen KI-Führerschein. Laut EU-Kommission ist für Art. 4 kein Zertifikat nötig. Ein Kurs mit diesem Namen kann trotzdem eine sinnvolle Maßnahme sein, wenn er zu Ihren Werkzeugen und Aufgaben passt.",
                },
                {
                  question: "Ist eine KI-Richtlinie Pflicht?",
                  answer:
                    "Art. 4 KI-Verordnung schreibt keine Richtlinie vor. Eine kurze Regelung ist trotzdem der einfachste Weg, erlaubte Werkzeuge und Daten festzulegen. Sie ergänzt die Schulung und gehört mit Datum in Ihre Ablage.",
                },
                {
                  question: "Welche Änderungen gelten bei der KI-Schulung seit 2026?",
                  answer:
                    "Seit dem 27. Juli 2026 müssen Betriebe die Entwicklung der KI-Kompetenz unterstützen, statt ein ausreichendes Maß sicherzustellen. Ein bestimmtes Niveau je Person müssen sie nicht garantieren. Grundlage ist die Verordnung (EU) 2026/1744.",
                },
                {
                  question: "Müssen alle Mitarbeiter eine KI-Schulung machen?",
                  answer:
                    "Nein. Art. 4 betrifft Personen, die mit Betrieb und Nutzung von KI-Systemen befasst sind, auch externe in Ihrem Auftrag. Wer beruflich keine KI nutzt, ist nicht gemeint. Inhalt und Tiefe richten sich nach Vorwissen, Aufgabe und Risiko.",
                },
                {
                  question: "Brauchen wir einen KI-Beauftragten?",
                  answer:
                    "Art. 4 verlangt keinen. Das sagen sowohl die EU-Kommission als auch die Bundesnetzagentur. Eine feste Ansprechperson hilft aber, damit Fragen schnell geklärt werden und die Unterlagen aktuell bleiben.",
                },
              ]}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen wissen, welche Schulung für Ihr Team angemessen ist? Wir
              gehen Ihre Werkzeuge und Aufgaben mit Ihnen durch und sagen auch, wenn
              eine kurze Einweisung reicht.{" "}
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
          <BlogLayout.NavigationItem idLink="aenderung">
            Was sich geändert hat
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="wen">
            Für wen sie gilt
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bussgeld">
            Bußgeld und Aufsicht
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="inhalte">
            Inhalte je Gruppe
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="umsetzen">
            Fünf Schritte
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="nachweis">
            Muster für den Nachweis
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kanzleien">
            Kanzleien und Betriebsrat
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bluebatch">
            Schulung für Claude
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

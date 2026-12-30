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
  slug: "claude-projects",
  author: "Max Hänsel",
  date: "2026-12-11",
  image: "/blog/claude-projects/konzept.png",
  tags: ["ki", "automatisierung", "development"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Projects mit Projektkoordinator: Claude verteilt Arbeit auf parallele Threads und behält den Überblick. Konzept, Einrichtung, Grenzen und Datenschutz.";

export const metadata: Metadata = {
  title: "Claude Projects: Projektkoordinator und Threads erklärt | Bluebatch",
  description,
  openGraph: {
    title:
      "Claude Projects: Wie der Projektkoordinator Arbeit auf Threads verteilt",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-projects/konzept.png",
        width: 1200,
        height: 675,
        alt: "Schaubild: Der Projektkoordinator in Claude nimmt Aufgaben an und verteilt sie auf parallele Threads",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-projects",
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
  docs: "https://code.claude.com/docs/de/claude-projects",
  blog: "https://claude.com/blog/projects-redesigned",
  routines: "https://code.claude.com/docs/de/routines",
};

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Projects: Wie der Projektkoordinator Arbeit auf Threads
          verteilt
        </BlogHero.Headline>

        <GeoSummary>
          Claude Projects ist ein laufendes Gespräch, in dem Claude als
          Projektkoordinator arbeitet. Sie beschreiben, was zu tun ist. Claude
          startet für jede Aufgabe einen eigenen Thread, der parallel arbeitet
          und sich meldet, wenn er fertig ist. Anweisungen, Gedächtnis und
          Kontext teilen sich alle Threads. Die Funktion ist in Claude Code als
          Beta verfügbar.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>9 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-11">11. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-projects/konzept.png"
          alt="Schaubild: Sie geben Ziele und Aufgaben an den Projektkoordinator. Er startet Threads, etwa für eine Angebotsvorlage, eine Ticket-Auswertung und Website-Texte, jeweils mit Status. Anweisungen, Gedächtnis, Kontext und Konnektoren gelten für alle."
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Bisher war Claude ein Gesprächspartner für eine Aufgabe nach der
              anderen. Mit den neuen Projects wird Claude zum Koordinator: Sie
              geben ein Vorhaben vor, Claude zerlegt es, startet für jede
              Teilaufgabe einen eigenen Thread und behält den Überblick, was
              fertig ist und wo eine Entscheidung von Ihnen fehlt.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Projektkoordinator:</strong> nimmt Aufgaben an,
                entscheidet, was ein eigener Thread wird, und beantwortet
                kurze Fragen direkt.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Threads:</strong> eigene Sitzungen mit eigenem
                Kontext, die parallel arbeiten und sich nach Abschluss
                zurückmelden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Gemeinsam:</strong> Projektanweisungen, ein
                Projektgedächtnis, Dateien, Repositories und Konnektoren.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Verfügbar</strong> als Beta in Claude Code im Web, in
                der Desktop-App und in der Mobile-App, für Pro, Max, Ultra,
                Team und Enterprise.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="konzept">Das Konzept: Koordinator statt Chat</Typo.H2>
            <Typo.Paragraph>
              Anthropic beschreibt Projects in der{" "}
              <Ext href={SRC.docs}>Dokumentation</Ext> so: &bdquo;Ein Projekt
              ist ein laufendes Gespräch, in dem Claude einen Strom
              zusammenhängender Arbeiten für Sie koordiniert. Sie teilen ihm
              mit, was getan werden muss, und er startet einen Thread für jede
              Aufgabe.&ldquo;
            </Typo.Paragraph>
            <Typo.Paragraph>
              Das Bild dahinter kennt jeder aus dem Büro. Sie haben eine
              Projektleitung, die Aufträge entgegennimmt, sie an Leute im Team
              verteilt und nur die Ergebnisse einsammelt. Niemand erwartet von
              der Projektleitung, dass sie jeden Arbeitsschritt selbst macht
              oder mitliest. Anthropic sagt es im{" "}
              <Ext href={SRC.blog}>Ankündigungsbeitrag</Ext> noch direkter:
              Man soll Claude im Projekt so briefen wie einen &bdquo;chief of
              staff&ldquo;, also wie die rechte Hand der Geschäftsführung.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Der Vorteil liegt im Kontext. Ein einzelner Chat wird mit jeder
              Aufgabe länger und unübersichtlicher, Claude verliert irgendwann
              den Faden. Im Projekt hat jeder Thread sein eigenes
              Kontextfenster und sieht nur, was er für seine Aufgabe braucht.
              Der Koordinator sieht nur die Rückmeldungen. So bleibt beides
              schlank, auch wenn das Projekt über Wochen läuft.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="projektkoordinator">Was der Projektkoordinator macht</Typo.H2>
            <Typo.Paragraph>
              Den Begriff &bdquo;Projektkoordinator&ldquo; verwendet Anthropic
              selbst, in der Oberfläche heißt die Rolle &bdquo;Project
              coordinator&ldquo;. Laut Dokumentation nimmt Claude in dieser
              Rolle &bdquo;entgegen, was Sie senden, entscheidet, was zu einem
              Thread wird, und behält den Überblick über jeden Thread, den es
              gestartet hat. Es sieht, was die Threads zurückmelden, nicht
              jeden einzelnen Schritt, den sie ausführen.&ldquo;
            </Typo.Paragraph>
            <Typo.H3>Arbeit verteilen</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                Für jede neue Aufgabe startet der Koordinator einen Thread oder
                gibt sie an den Thread, der schon an diesem Thema arbeitet.
              </Typo.ListItem>
              <Typo.ListItem>
                Mehrere unabhängige Aufgaben in einer Nachricht werden zu
                mehreren Threads, die parallel laufen.
              </Typo.ListItem>
              <Typo.ListItem>
                Kurze Fragen beantwortet der Koordinator direkt, ohne Thread.
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Überblick behalten</Typo.H3>
            <Typo.Paragraph>
              Die Übersicht sortiert alle Threads nach Status: Bereit zur
              Überprüfung, Wartet auf Sie, Arbeitet, Landing, Untätig, Gelöst.
              Die vollständigen Ergebnisse bleiben im jeweiligen Thread. Wer
              Details sehen oder nachsteuern will, öffnet den Thread und
              schreibt direkt hinein.
            </Typo.Paragraph>
            <Typo.H3>Steuern wie eine Projektleitung</Typo.H3>
            <Typo.Paragraph>
              Wie der Koordinator arbeiten soll, sagen Sie ihm einfach, etwa
              &bdquo;Führen Sie höchstens zwei Threads gleichzeitig aus&ldquo;.
              Solche Vorgaben merkt sich Claude im Projektgedächtnis. Für den
              Koordinator und für die Threads lässt sich in den
              Projekteinstellungen jeweils ein eigenes Modell wählen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="bausteine">Die Bausteine eines Projekts</Typo.H2>
            <Typo.Paragraph>
              Neben Koordinator und Threads hat jedes Projekt vier Dinge, die
              für alle Beteiligten gelten:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Baustein</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Was er macht</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>Projektanweisungen</DataTable.Cell>
                  <DataTable.Cell>
                    Text bis 16.000 Zeichen, der an den Koordinator und jeden
                    neuen Thread geht. Hier stehen Ziel, Regeln und Stil.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Projektgedächtnis</DataTable.Cell>
                  <DataTable.Cell>
                    Wächst mit dem Projekt. Jeder Thread liest beim Start die
                    Indexdatei MEMORY.md und öffnet weitere Notizen bei
                    Bedarf.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Kontext</DataTable.Cell>
                  <DataTable.Cell>
                    GitHub-Repositories, hochgeladene Dateien und
                    Google-Drive-Ordner, bis zu 10 Ordner je Projekt.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Konnektoren</DataTable.Cell>
                  <DataTable.Cell>
                    MCP-Werkzeuge aus dem eigenen Claude-Konto, einmal
                    verbunden, in jedem Thread nutzbar.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Geplante Aufgaben</DataTable.Cell>
                  <DataTable.Cell>
                    Wiederkehrende Arbeit, die als Threads im Projekt läuft,
                    etwa jeden Montag ein Bericht.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Wer schon mit{" "}
              <Link href="/blog/claude-skills" className={linkClass}>
                Claude Skills
              </Link>{" "}
              arbeitet, erkennt das Prinzip wieder: Wissen und Regeln einmal
              sauber hinterlegen, statt sie in jedem Chat neu zu erklären.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="wann-projekt">Wann ein Projekt, wann nicht?</Typo.H2>
            <BlogImage
              src="/blog/claude-projects/wann-was.png"
              alt="Vergleich in drei Spalten: Einzelne Sitzung für eine abgeschlossene Aufgabe, auch lokal. Projekt für viele zusammenhängende Aufgaben über Tage oder Wochen, mit Koordinator, parallelen Threads und gemeinsamem Gedächtnis. Routine für wiederkehrende Aufgaben nach Zeitplan, auch als Teil eines Projekts."
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              Anthropic schreibt im Ankündigungsbeitrag, Projects seien für
              Arbeit gedacht, &bdquo;that takes longer than one reply and has
              more than one part&ldquo;. Also für alles, was länger dauert als
              eine Antwort und aus mehreren Teilen besteht. Die Beispiele aus
              der Dokumentation:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                &bdquo;Bringen Sie jeden Service auf die neue
                Lint-Konfiguration&ldquo;, ein Thread je Repository
              </Typo.ListItem>
              <Typo.ListItem>
                &bdquo;Bauen Sie, was docs/spec.md beschreibt&ldquo;
              </Typo.ListItem>
              <Typo.ListItem>
                Ein Thema, das man laufend füttert, etwa Fehlermeldungen eines
                Dienstes
              </Typo.ListItem>
              <Typo.ListItem>
                Auch ohne Code: &bdquo;Finden Sie die zehn häufigsten
                Integrationsfehler in diesen Tickets&ldquo;
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Für eine einzelne Aufgabe reicht eine normale Sitzung. Für
              reine Wiederholung, etwa einen Wochenbericht, gibt es{" "}
              <Ext href={SRC.routines}>Routinen</Ext>. Und für Arbeit mit
              einer lokalen Datenbank oder Software, die nur auf dem eigenen
              Rechner läuft, ist ein Cloud-Projekt der falsche Ort.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="beispiele">Beispiele aus dem Mittelstand</Typo.H2>
            <Typo.Paragraph>
              Die Beispiele von Anthropic kommen aus der Softwareentwicklung.
              Das Konzept passt aber auf viele Vorhaben, die in einem
              mittelständischen Unternehmen nebenbei laufen müssen. Drei
              Beispiele, wie ein Projekt aufgebaut sein könnte:
            </Typo.Paragraph>
            <Typo.H3>Website-Relaunch</Typo.H3>
            <Typo.Paragraph>
              Ein Projekt mit dem Repository der Website und dem
              Styleguide als Kontext. Der Koordinator startet je Seite einen
              Thread für neue Texte, einen für Weiterleitungen alter URLs und
              einen für Bilder und Alt-Texte. Sie prüfen, was in &bdquo;Bereit
              zur Überprüfung&ldquo; liegt.
            </Typo.Paragraph>
            <Typo.H3>Service-Tickets auswerten</Typo.H3>
            <Typo.Paragraph>
              Exporte aus dem Ticketsystem als Kontext. Ein Thread sucht die
              häufigsten Ursachen, einer entwirft Antwortbausteine, einer
              schreibt FAQ-Einträge. Eine geplante Aufgabe wertet jeden Monat
              die neuen Tickets aus.
            </Typo.Paragraph>
            <Typo.H3>Interne Tools ablösen</Typo.H3>
            <Typo.Paragraph>
              Die alte Excel-Makro-Sammlung soll in ein kleines Web-Tool
              wandern. Ein Thread dokumentiert die vorhandene Logik, einer baut
              die Oberfläche, einer schreibt Tests. Das gemeinsame Gedächtnis
              sorgt dafür, dass jeder Thread die Entscheidungen der anderen
              kennt.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="einrichtung">So richten Sie ein Projekt ein</Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                In claude.ai/code oder der Desktop-App links auf
                &bdquo;Projects&ldquo; und &bdquo;New project&ldquo; klicken.
              </Typo.ListItem>
              <Typo.ListItem>
                Namen vergeben und optional beschreiben, woran Sie arbeiten
                wollen.
              </Typo.ListItem>
              <Typo.ListItem>
                Kontext hinzufügen: Repositories, Dateien oder
                Google-Drive-Ordner.
              </Typo.ListItem>
              <Typo.ListItem>
                &bdquo;Projekt erstellen&ldquo;. Claude schlägt danach erste
                Aufgaben vor, die es sofort übernehmen kann.
              </Typo.ListItem>
              <Typo.ListItem>
                Unter Projekteinstellungen die Projektanweisungen schreiben:
                Ziel, Regeln, Ton, was Claude nicht tun soll.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Eine bestehende Cloud-Sitzung lässt sich auch nachträglich in ein
              Projekt verschieben. In Team- und Enterprise-Organisationen muss
              zuerst ein Owner die Funktion freischalten: Cloud-Sitzungen, die
              Zusammenführung von Chat und Cowork und den Schalter
              &bdquo;Project coordinator&ldquo;.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für GitHub-Repositories braucht man Schreibrechte und die Claude
              GitHub App. Cloud-Threads laden die CLAUDE.md eines Repositories,
              aber keine lokalen MCP-Server, Hooks oder Berechtigungsregeln.
              Wie Claude Code grundsätzlich funktioniert, erklärt unser
              Beitrag{" "}
              <Link href="/blog/was-ist-claude-code" className={linkClass}>
                Was ist Claude Code?
              </Link>
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="grenzen">Grenzen und Kosten</Typo.H2>
            <Typo.List>
              <Typo.ListItem>
                <strong>Beta:</strong> Projects mit Koordinator gibt es seit
                September 2026. Bei Pro, Max und Ultra wird die Funktion
                schrittweise eingeführt, teils mit Warteliste.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Nur im Web, Desktop und Mobil:</strong> nicht im
                Terminal, nicht in der VS-Code-Erweiterung und nicht im
                JetBrains-Plugin.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Ein Projekt gehört einer Person:</strong> &bdquo;Sie
                können ein Projekt nicht mit einem anderen Benutzer
                teilen.&ldquo; Gemeinsame Teamprojekte sind damit nicht
                möglich.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Nutzung:</strong> &bdquo;Mit einem Projekt erreichen
                Sie Ihre Nutzungslimits schneller als mit einer einzelnen
                Sitzung, insbesondere mit einem Pro-Plan.&ldquo; Koordinator,
                laufende Threads und Threads, die einen Pull Request
                beobachten, verbrauchen jeweils Kontingent.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Lokal nur über Umwege:</strong> Threads laufen
                standardmäßig in der Cloud. Über Remote Control kann ein Thread
                auf dem eigenen Rechner laufen, endet aber, wenn der Rechner
                schläft.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="datenschutz">Was das für den Datenschutz heißt</Typo.H2>
            <Typo.Paragraph>
              Projects läuft über ein Claude-Konto bei Anthropic, die Threads
              sind Cloud-Sitzungen auf der Infrastruktur von Anthropic. Laut
              Dokumentation steht die Funktion für Organisationen mit
              HIPAA-Vertrag, Zero Data Retention, eigenen
              Verschlüsselungsschlüsseln (CMEK) oder bestimmten
              Aufbewahrungsregeln nicht zur Verfügung. Über Amazon Bedrock gibt
              es Projects bisher nicht.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für den Mittelstand heißt das: Projects eignet sich gut für
              Softwareentwicklung, Website-Arbeit und Inhalte ohne
              personenbezogene Daten. Für Kundendaten, Personalakten oder
              Mandantenunterlagen würden wir bei Claude über Bedrock in der EU
              bleiben. Wie sich beides sauber trennen lässt, steht auf unserer
              Seite zu{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude und Datenschutz
              </Link>
              . Wer Agenten mit Daten in Frankfurt betreiben will, findet die
              neue AWS-Variante in{" "}
              <Link href="/blog/claude-managed-agents-aws" className={linkClass}>
                Claude Managed Agents auf AWS
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Für Wissen, das im ganzen Team gilt statt nur in einem Projekt, gibt es den{" "}
              <Link href="/managed-claude/integrationen/wissen" className={linkClass}>
                Wissens-MCP
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              faqs={[
                {
                  question: "Was sind Claude Projects?",
                  answer:
                    "Ein Projekt ist ein laufendes Gespräch in Claude Code, in dem Claude als Projektkoordinator zusammenhängende Arbeit verteilt. Für jede Aufgabe startet Claude einen eigenen Thread, der parallel arbeitet und sich nach Abschluss zurückmeldet. Anweisungen, Gedächtnis und Kontext gelten für alle Threads.",
                },
                {
                  question: "Was macht der Projektkoordinator in Claude?",
                  answer:
                    "Er nimmt Ihre Aufgaben entgegen, entscheidet, was ein eigener Thread wird, gibt Folgeaufgaben an passende Threads weiter und beantwortet kurze Fragen direkt. Er sieht die Rückmeldungen der Threads, nicht jeden einzelnen Arbeitsschritt.",
                },
                {
                  question: "Was ist der Unterschied zu den alten Claude-Projekten?",
                  answer:
                    "Die klassischen Projekte in claude.ai und Cowork gruppieren Gespräche und Dateien. Die neuen Projects haben zusätzlich einen Koordinator und Threads, die selbstständig und parallel arbeiten. Wer beim Anlegen den Schalter Project coordinator ausschaltet, bekommt ein klassisches Projekt.",
                },
                {
                  question: "Welche Pläne brauchen Claude Projects?",
                  answer:
                    "Pro, Max, Ultra, Team oder Enterprise. Bei Team und Enterprise muss ein Owner die Funktion freischalten. Bei Pro, Max und Ultra wird sie schrittweise ausgerollt.",
                },
                {
                  question: "Kann ich ein Claude-Projekt mit meinem Team teilen?",
                  answer:
                    "Nein. Laut Dokumentation gehört ein Projekt einem einzelnen Benutzer und lässt sich nicht teilen.",
                },
                {
                  question: "Wo laufen die Threads?",
                  answer:
                    "Standardmäßig als Cloud-Sitzungen bei Anthropic, jeweils mit eigenem Branch, wenn ein Repository dabei ist. Über Remote Control kann ein Thread auch auf dem eigenen Rechner laufen.",
                },
                {
                  question: "Sind Claude Projects DSGVO-konform nutzbar?",
                  answer:
                    "Für Arbeit ohne personenbezogene Daten, etwa Code oder Website-Texte, ja. Für sensible Daten empfehlen wir Claude über Amazon Bedrock in der EU, denn Projects läuft über Anthropic und ist für Organisationen mit Zero Data Retention oder CMEK nicht verfügbar.",
                },
              ]}
            >
              <FaqContainer.Headline>
                Häufige Fragen zu Claude Projects
              </FaqContainer.Headline>
            </FaqContainer>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen wissen, welche Vorhaben in Ihrem Unternehmen sich für
              ein Projekt mit Koordinator eignen und welche Daten besser in der
              EU bleiben? In unserer{" "}
              <Link href="/managed-claude/coaching" className={linkClass}>
                Claude-Schulung für Teams
              </Link>{" "}
              zeigen wir das an Ihren eigenen Aufgaben. Oder{" "}
              <Link href="/contact" className={linkClass}>
                sprechen Sie uns direkt an
              </Link>
              .
            </Typo.Paragraph>
          </div>
        </BlogLayout.Content>

        <BlogLayout.Navigation>
          <BlogLayout.NavigationItem idLink="kurzfassung">
            Kurzfassung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="konzept">
            Das Konzept
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="projektkoordinator">
            Der Projektkoordinator
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="bausteine">
            Die Bausteine
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="wann-projekt">
            Wann ein Projekt?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="beispiele">
            Beispiele
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="einrichtung">
            Einrichtung
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="grenzen">
            Grenzen und Kosten
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="datenschutz">
            Datenschutz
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

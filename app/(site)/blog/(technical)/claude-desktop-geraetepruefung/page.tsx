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
  slug: "claude-desktop-geraetepruefung",
  author: "Max Hänsel",
  date: "2026-12-29",
  image: "/blog/claude-desktop-geraetepruefung/konzept.png",
  tags: ["ki", "security"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Desktop Geräteprüfung: Wer laut Anthropic betroffen war, was Ihre IT jetzt tun sollte und warum der Third-Party-Modus nicht dabei war.";

export const metadata: Metadata = {
  title: "Claude Desktop Geräteprüfung: Was jetzt zählt | Bluebatch",
  description,
  openGraph: {
    title: "Claude Desktop Geräteprüfung: Wer betroffen war und was jetzt zählt",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-desktop-geraetepruefung/konzept.png",
        width: 1200,
        height: 675,
        alt: "Geräteprüfung in Claude Desktop: Privatkonten möglicherweise betroffen, Team, Enterprise und Third-Party-Modus laut Anthropic nicht",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-desktop-geraetepruefung",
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

const SUPPORT = "https://support.claude.com/en/articles";
const DOCS_3P = "https://claude.com/docs/third-party/claude-desktop";

const SRC = {
  test: `${SUPPORT}/19289096-removing-a-fraud-prevention-test-from-claude`,
  policy: `${SUPPORT}/12622667-enterprise-configuration-for-claude-desktop`,
  tenant: `${SUPPORT}/13198485-enforce-network-level-access-control-with-tenant-restrictions`,
  overview: `${DOCS_3P}/overview`,
  telemetry: `${DOCS_3P}/telemetry`,
  updates: `${DOCS_3P}/updates`,
  mdm: `${DOCS_3P}/mdm`,
  storage: `${DOCS_3P}/data-storage`,
  tnw: "https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic",
  card55:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-opus-5-5.html",
};

const AFFECTED = [
  ["Free, Pro, Max oder Ultra in Claude Desktop", "Möglich, unter 10 Prozent der Konten"],
  ["Privatkonto auf dem Dienstrechner", "Möglich"],
  ["Team oder Enterprise", "Nein"],
  ["API-Konten und Claude Code im Terminal", "Nein"],
  ["Claude Desktop im Third-Party-Modus", "Nein"],
];

const COMPARISON = [
  [
    "Wohin Ihre Anfragen gehen",
    "An Anthropic",
    "An den Anbieter, den Sie festlegen, etwa Amazon Bedrock oder ein Gateway",
  ],
  [
    "Anmeldung",
    "Konto bei Anthropic",
    "Kein Claude-Konto nötig, wenn Cloud-Anbieter oder Gateway direkt eingerichtet sind",
  ],
  ["Chatverlauf", "Bei Anthropic", "Lokal auf dem Rechner"],
  [
    "Konfiguration",
    "Admin-Konsole von Anthropic, einzelne Regeln per Geräteverwaltung",
    "Geräteverwaltung, eigener Konfigurationsserver oder Admin-Konsole",
  ],
  ["Neue Funktionen", "Früher", "Später"],
];

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Desktop Geräteprüfung: Wer betroffen war und was jetzt zählt
        </BlogHero.Headline>

        <GeoSummary>
          Die Claude Desktop Geräteprüfung war ein Test von Anthropic gegen
          Kontenbetrug. Er lief vom 15. bis 27. Dezember 2026 bei unter zehn
          Prozent der Privatkonten in der App. Team, Enterprise und Claude im
          Third-Party-Modus waren laut Anthropic nie dabei. Unternehmen sollten
          jetzt die App aktualisieren und Privatkonten auf Dienstrechnern
          ablösen.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>7 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-29">29. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-desktop-geraetepruefung/konzept.png"
          alt="Wer von der Geräteprüfung in Claude Desktop betroffen war: Privatkonten möglich, Team und Enterprise nein, Third-Party-Modus nein, jeweils laut Anthropic"
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung für Entscheider</Typo.H2>
            <Typo.Paragraph>
              Die Claude Desktop Geräteprüfung hat über die Feiertage für
              Diskussionen gesorgt. Inzwischen gibt es eine{" "}
              <Ext href={SRC.test}>offizielle Erklärung von Anthropic</Ext>. Das
              Wichtigste:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Der Test ist beendet.</strong> Anthropic hat ihn für alle
                abgeschaltet, entfernt den Code aus der App und löscht die
                erhobenen Daten.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Firmenkonten waren nicht dabei.</strong> Team und
                Enterprise waren laut Anthropic nie Teil des Tests. Privatkonten
                auf Dienstrechnern schon eher.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Der Third-Party-Modus war auch nicht dabei.</strong>{" "}
                Dort läuft dieselbe App über einen Anbieter, den Sie selbst
                festlegen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Zu tun bleibt trotzdem etwas:</strong> Version prüfen,
                Privatkonten finden, Anmeldung zentral regeln.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-war-das">Was hat Anthropic geprüft?</Typo.H2>
            <Typo.Paragraph>
              Anthropic wollte nach eigener Aussage Konten erkennen, die in
              großer Zahl gefälscht und weiterverkauft werden. Je nach Gerät
              erfasste der Test{" "}
              <Ext href={SRC.test}>unter anderem diese Angaben</Ext>:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Gerätekennungen:</strong> Maschinen-ID, Seriennummern und
                öffentliche Schlüssel des Sicherheitschips, vor dem Speichern
                in Prüfwerte umgerechnet
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Hardware und System:</strong> Prozessor, Speicher,
                Grafikkarte, Version des Betriebssystems, Stand von
                Verschlüsselung und Virenschutz
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Netzwerk und Region:</strong> Verbindungsart, VPN oder
                Proxy, Zeitzone, Sprache und Land
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Umgebung:</strong> Fernzugriff, Verwaltung durch
                Arbeitgeber oder Schule und bestimmte Werkzeuge, etwa zum
                Verschleiern eines Geräts
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Chats, Dokumente und Eingaben hat der Test laut Anthropic nicht
              gelesen. Das Unternehmen räumt aber ein, dass der Code breiter war
              als nötig und Zugriff auf Daten erlaubt hätte, die nicht erhoben
              wurden. Künftig will es bei solchen Tests transparenter sein.
            </Typo.Paragraph>
            <Typo.H3>Was unabhängige Entwickler gefunden haben</Typo.H3>
            <Typo.Paragraph>
              Bekannt wurde der Test nicht durch Anthropic, sondern durch
              Entwickler, die die App zerlegt haben. Laut{" "}
              <Ext href={SRC.tnw}>The Next Web</Ext> konnte der Code auf einem
              Windows-PC einen Bericht mit 136 Feldern erstellen und fünf
              Sekunden lang Tastendrücke zählen, ohne zu erfassen, welche Tasten
              es waren. Das beschreibt, was der Code konnte, nicht was bei
              echten Nutzern übertragen wurde. Eine Einstellung zum Abschalten
              fanden die Entwickler nicht.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Genau das ist der Punkt für Unternehmen. Betrug zu bekämpfen ist
              legitim. Aber wer Software auf Dienstrechnern verantwortet, muss
              wissen, was sie abfragt, und das vorher.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="betroffen">War Ihr Unternehmen betroffen?</Typo.H2>
            <Typo.Paragraph>
              Das hängt vom Konto ab, nicht vom Rechner. So lautet die{" "}
              <Ext href={SRC.test}>Auskunft von Anthropic</Ext>:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Nutzung</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Im Test, laut Anthropic
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {AFFECTED.map(([usage, affected]) => (
                  <DataTable.Row key={usage}>
                    <DataTable.Cell bold>{usage}</DataTable.Cell>
                    <DataTable.Cell>{affected}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Die zweite Zeile ist die heikle. Wo es kein offizielles Claude
              gibt, greifen Mitarbeiter womöglich zum eigenen Konto. Dann kann ein
              Dienstrechner im Test gewesen sein, ohne dass die IT davon weiß.
              Ob Anthropic einzelne Betroffene informiert, steht in der
              Erklärung nicht.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Finden Sie auf einem Rechner eine Datei namens „Umber Finch“, ist
              das kein Beweis. Laut Anthropic entstand sie schon, wenn die App
              beim Server anfragte, ob sie prüfen darf. Auch die Apps für iOS und
              Android enthielten Code für einen ähnlichen Test. Er ist
              abgeschaltet und soll mit kommenden Updates verschwinden.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="massnahmen">Was Ihre IT jetzt tun sollte</Typo.H2>
            <Typo.H3>1. Version prüfen</Typo.H3>
            <Typo.Paragraph>
              Der Code ist{" "}
              <Ext href={SRC.test}>ab diesen Versionen entfernt</Ext>:
              20.3155.2 im Standardkanal „stable“, 20.9373.0 im Kanal „latest“
              und 19.39161.8 im langsameren Kanal „staggered“. Normalerweise
              aktualisiert sich die App selbst. Verteilt Ihre IT die Updates,
              muss sie die neue Version ausrollen. Auf Linux kommt sie über die
              Paketverwaltung.
            </Typo.Paragraph>
            <Typo.H3>2. Privatkonten finden</Typo.H3>
            <Typo.Paragraph>
              Fragen Sie offen nach, wer Claude mit einem eigenen Konto nutzt,
              und bieten Sie gleich eine Alternative an. Ein Verbot ohne Ersatz
              verlagert die Nutzung nur aufs private Handy.
            </Typo.Paragraph>
            <Typo.H3>3. Anmeldung festlegen</Typo.H3>
            <Typo.Paragraph>
              Mit dem Schlüssel <code>forceLoginOrgUUID</code> lässt Claude
              Desktop{" "}
              <Ext href={SRC.policy}>
                nur Konten Ihrer eigenen Organisation
              </Ext>{" "}
              zu. Die IT verteilt ihn über die Geräteverwaltung. Mit Enterprise
              können Sie fremde Konten zusätzlich{" "}
              <Ext href={SRC.tenant}>im Firmennetz sperren</Ext>.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="third-party">
              Claude im Third-Party-Modus: Was ist anders?
            </Typo.H2>
            <Typo.Paragraph>
              Claude Desktop hat einen Betriebsmodus, den viele nicht kennen.
              Anthropic nennt ihn{" "}
              <Ext href={SRC.overview}>Claude Desktop on third-party</Ext>. Ihr
              Team nutzt dieselbe App. Die Anfragen gehen aber an einen Anbieter,
              den Sie bestimmen, zum Beispiel an Amazon Bedrock oder an ein
              eigenes Gateway. Gedacht ist der Modus laut Anthropic für
              Organisationen, die ihre Daten aus Gründen der Sicherheit, der
              Regulierung oder ihrer Verträge nicht über Anthropic leiten dürfen.
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-desktop-geraetepruefung/third-party.png"
              alt="Datenwege im Third-Party-Modus mit Bedrock: Prompts, Dateien und Antworten gehen vom Rechner an Gateway oder Amazon Bedrock, an Anthropic gehen Diagnose und Nutzungsstatistik ohne Chatinhalte, beides abschaltbar"
              width={1200}
              height={675}
            />
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Merkmal</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Claude Desktop Standard</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Third-Party-Modus</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                {COMPARISON.map(([feature, standard, thirdParty]) => (
                  <DataTable.Row key={feature}>
                    <DataTable.Cell bold>{feature}</DataTable.Cell>
                    <DataTable.Cell>{standard}</DataTable.Cell>
                    <DataTable.Cell>{thirdParty}</DataTable.Cell>
                  </DataTable.Row>
                ))}
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Quellen für den Vergleich sind die{" "}
              <Ext href={SRC.overview}>Übersicht</Ext> und die Seite zur{" "}
              <Ext href={SRC.storage}>Datenspeicherung</Ext> in der Dokumentation
              von Anthropic.
            </Typo.Paragraph>
            <Typo.H3>Third Party heißt nicht automatisch ohne Anthropic</Typo.H3>
            <Typo.Paragraph>
              Damit Sie nicht vom einen blinden Fleck in den nächsten geraten,
              gehören drei Einschränkungen dazu:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Telemetrie ist ab Werk meist an.</strong> Die App sendet
                Absturzberichte und Nutzungsstatistik an Anthropic, laut
                Dokumentation nie Prompts oder Antworten. Beides und vier weitere
                Verbindungen lassen sich{" "}
                <Ext href={SRC.telemetry}>einzeln abschalten</Ext>. Mit dem
                Standard-Installer bleibt danach <code>downloads.claude.ai</code>{" "}
                für Programmteile nötig. Wer über die Admin-Konsole von Anthropic
                konfiguriert, behält außerdem Verbindungen für Konfiguration und
                Anmeldung.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Der Anbieter entscheidet.</strong> Bei Amazon Bedrock
                verarbeitet AWS die Inhalte. Bei Microsoft Foundry und der Claude
                Platform on AWS landen sie{" "}
                <Ext href={SRC.overview}>
                  weiterhin in einem Dienst von Anthropic
                </Ext>
                .
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Der Rückweg muss zu sein.</strong> Ohne Sperre können
                Nutzer sich wieder mit einem Konto bei claude.ai anmelden. Der
                Schlüssel <code>deploymentMode</code> mit dem Wert{" "}
                <code>3p</code>{" "}
                <Ext href={SRC.mdm}>legt den Modus für das Gerät fest</Ext>, wenn
                dasselbe Profil auch den Anbieter oder den Konfigurationsserver
                enthält.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Auch Updates bleiben Pflicht. Schaltet Ihre IT die automatischen
              Updates ab, muss sie{" "}
              <Ext href={SRC.updates}>jede neue Version selbst verteilen</Ext>.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="loesung">
              Die fertige Lösung: Private Claude AI Gateway
            </Typo.H2>
            <Typo.Paragraph>
              Den Third-Party-Modus können Sie selbst aufbauen. Dafür brauchen
              Sie ein AWS-Konto, eine Anmeldung für alle Mitarbeiter, Profile
              für jedes Gerät und jemanden, der das pflegt. Wie das geht, steht
              Schritt für Schritt im Beitrag{" "}
              <Link
                href="/blog/claude-cowork-bedrock-dsgvo"
                className={linkClass}
              >
                Claude Cowork über Amazon Bedrock
              </Link>
              .
            </Typo.Paragraph>
            <Typo.Paragraph>
              Oder Sie nehmen die fertige Variante. Unser Private Claude AI
              Gateway steht bei AWS in Frankfurt und versorgt Claude Desktop mit
              allem, was der Third-Party-Modus braucht:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Keine Privatkonten mehr nötig:</strong> Ihr Team meldet
                sich mit dem Firmenkonto an, ohne eigenes Konto bei Anthropic.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Zentral gesteuert:</strong> Modelle, Connectors und
                Regeln kommen vom Gateway, die Telemetrie an Anthropic ist dabei
                ausgeschaltet.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Kein Preis pro Kopf:</strong> 1.500 Euro Einrichtung
                einmalig, danach zahlen Sie den Verbrauch.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Schnell startklar:</strong> in einer Woche.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Eine Grenze nennen wir gleich mit: Das Gateway steht in Frankfurt,
              ein Modell wie <Ext href={SRC.card55}>Claude Opus 5.5</Ext> rechnet
              über das EU-Profil von AWS aber in mehreren EU-Regionen, nicht nur
              in Deutschland. Was die App im Alltag kann, zeigt die Seite{" "}
              <Link href="/managed-claude/claude-app" className={linkClass}>
                Claude App für Unternehmen
              </Link>
              .
            </Typo.Paragraph>
            <Typo.H3>Wann Team oder Enterprise reicht</Typo.H3>
            <Typo.Paragraph>
              Nicht jeder braucht den Third-Party-Modus. Dürfen Ihre Daten zu
              Anthropic, ist ein Team- oder Enterprise-Vertrag laut{" "}
              <Ext href={SRC.overview}>Anthropic</Ext> einfacher zu verteilen und
              bekommt neue Funktionen früher. Auch damit wären Sie nicht im Test
              gewesen. Anders sieht es aus, wenn Sie mit Mandantendaten,
              Patientendaten oder strengen Vorgaben Ihrer Kunden arbeiten. Was
              dann gilt, haben wir unter{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude Datenschutz
              </Link>{" "}
              zusammengefasst. Ob ein Anbieter Eingaben speichert, ist eine
              eigene Frage, dazu mehr im Beitrag{" "}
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

          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zur Geräteprüfung in Claude Desktop"
              faqs={[
                {
                  question: "Ist Claude Desktop Spyware?",
                  answer:
                    "Einige Kritiker haben die Geräteprüfung so genannt. Belegt ist: Ein Test hat technische Daten von Geräten erfasst, ohne die Nutzer vorher klar zu informieren. Laut Anthropic wurden keine Chats, Dokumente oder Eingaben gelesen. Der Test ist beendet, der Code wird entfernt.",
                },
                {
                  question: "Welche Version von Claude Desktop ist bereinigt?",
                  answer:
                    "Laut Anthropic 20.3155.2 im Kanal stable, 20.9373.0 oder höher im Kanal latest und 19.39161.8 oder höher im Kanal staggered. Verwaltet Ihre IT die Updates, muss sie die Version selbst verteilen.",
                },
                {
                  question:
                    "Waren Team- und Enterprise-Konten von der Geräteprüfung betroffen?",
                  answer:
                    "Nein, laut Anthropic lief der Test dort nie. Betroffen sein konnte aber ein privates Konto, das jemand auf einem Dienstrechner nutzt.",
                },
                {
                  question: "Muss ich die Löschung meiner Daten beantragen?",
                  answer:
                    "Nein. Anthropic löscht die erhobenen Daten nach eigener Aussage von sich aus. Ausgenommen sind Fälle, in denen das Unternehmen gesetzlich zur Aufbewahrung verpflichtet ist.",
                },
                {
                  question: "Was ist der Third-Party-Modus von Claude Desktop?",
                  answer:
                    "Ein Betriebsmodus, in dem die App ihre Anfragen an einen Anbieter Ihrer Wahl schickt, etwa Amazon Bedrock oder ein eigenes Gateway. Der Chatverlauf liegt lokal auf dem Rechner. Laut Anthropic lief die Geräteprüfung in diesem Modus nie.",
                },
              ]}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Sie wollen Claude im Unternehmen nutzen, ohne sich auf Privatkonten
              zu verlassen? Wir zeigen Ihnen die fertige Lösung an Ihrem eigenen
              Anwendungsfall.{" "}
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
          <BlogLayout.NavigationItem idLink="was-war-das">
            Was geprüft wurde
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="betroffen">
            Wer betroffen war
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="massnahmen">
            Drei Maßnahmen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="third-party">
            Third-Party-Modus
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="loesung">
            Fertige Lösung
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

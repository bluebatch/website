import type { Metadata } from "next";
import {
  Boxes,
  Database,
  Gauge,
  KeyRound,
  LayoutDashboard,
  Lock,
  Package,
  Plug,
  ServerCog,
  ShieldCheck,
  Container,
  UserCheck,
} from "lucide-react";
import { ContentWrapper, SimpleGrid } from "@/components/layout";
import { Typo, IntroBox, ProseColumns, DataTable, FaqContainer, TimelineAsSteps, TimelineAsStepsStep } from "@/components/ui";
import { OfferCard, ComparisonCard, BeforeCard, AfterCard, ComparisonHeadline, ComparisonList, ComparisonListItem } from "@/components/cards";
import { FeatureRow } from "@/components/sections";
import { CodeWindow } from "@/components/mockups";
import { ContactButton, InternalLink } from "@/components/buttons";
import {
  Hero2Column,
  Hero2ColumnTextColumn,
  Hero2ColumnMediaColumn,
  Hero2ColumnPreHeadline,
  Hero2ColumnHeadline,
  Hero2ColumnDescription,
  Hero2ColumnCallToAction,
} from "@/components/heroes";
import IconTitle from "../icon-title";
import { AblaufGrafik, AppEntstehtMock, PruefprotokollMock, TresorMock, FreigabenMock, BudgetMock } from "./grafiken";

// MOCKUP: Neue Angebotsseite "App-Werkstatt" (Arbeitstitel).
// Nicht veröffentlicht: noindex und publish: false (raus aus der Sitemap).
// Produktdetails, Preise und Namen sind Platzhalter und müssen geprüft werden.

export const metaCustom = { publish: false };

const description =
  "Fachabteilungen bauen interne Apps mit Claude Code, die IT legt die Regeln fest: Arbeitsplatz im Container, Prüfung vor jeder Veröffentlichung, Login per SSO, Modelle über das Private Claude AI Gateway in Frankfurt.";

export const metadata: Metadata = {
  title: "App-Werkstatt: Fachabteilungen bauen Apps mit Claude Code | Bluebatch",
  description,
  robots: { index: false, follow: false },
  alternates: {
    canonical: "/managed-claude/app-werkstatt",
  },
};

const WORKSPACE = `$ claude
> Bestellungen aus dem ERP als Tabelle je Lieferant, mit Excel-Export

● Plan erstellt (4 Schritte)
● Schlüssel ERP_DB_URL aus dem Tresor geladen (Wert verborgen)
● app.py, templates/index.html angelegt
● Test mit Beispieldaten: 4 Lieferanten, Summen stimmen
✗ Aufruf von pypi.org blockiert: nur interne Paketquelle erlaubt
● openpyxl aus der Paketquelle installiert

Soll ich die App zur Prüfung einreichen? (j/n)`;

export default function Page() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <ContentWrapper isFirstSection>
        <Hero2Column>
          <Hero2ColumnTextColumn>
            <Hero2ColumnPreHeadline>App-Werkstatt · KI-Coding für Fachabteilungen</Hero2ColumnPreHeadline>
            <Hero2ColumnHeadline>Ihre Fachabteilung baut die App. Ihre IT bestimmt die Regeln.</Hero2ColumnHeadline>
            <Hero2ColumnDescription geo>
              Die App-Werkstatt von Bluebatch ist eine Plattform, auf der Fachabteilungen interne Anwendungen mit Claude Code selbst bauen. Gebaut wird in einem Container statt auf dem Laptop, jede App wird vor der Veröffentlichung automatisch geprüft und läuft hinter Ihrem Firmen-Login. Die Modellaufrufe gehen über das Private Claude AI Gateway in Frankfurt.
            </Hero2ColumnDescription>
            <Hero2ColumnCallToAction>
              <ContactButton icon="chat">Technik-Gespräch buchen</ContactButton>
              <InternalLink href="#ablauf" className="self-center sm:ml-4">
                So funktioniert es
              </InternalLink>
            </Hero2ColumnCallToAction>
          </Hero2ColumnTextColumn>
          <Hero2ColumnMediaColumn>
            <AblaufGrafik />
          </Hero2ColumnMediaColumn>
        </Hero2Column>
      </ContentWrapper>

      {/* ── Problem ──────────────────────────────────────────────────────── */}
      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Warum eine Plattform</IntroBox.PreHeadline>
          <IntroBox.Headline>Ihre Teams bauen schon mit KI. Die Frage ist nur, wo.</IntroBox.Headline>
          <IntroBox.Paragraph>
            Mit Claude Code baut eine Sachbearbeiterin in einer Stunde, wofür früher ein IT-Projekt nötig war. Ohne Rahmen entsteht dabei Schatten-IT: Code auf Laptops, Passwörter im Quelltext, Pakete direkt aus dem Internet. Die App-Werkstatt gibt dem Ganzen einen festen Ort.
          </IntroBox.Paragraph>
        </IntroBox>
        <ComparisonCard>
          <BeforeCard>
            <ComparisonHeadline>Ohne Plattform</ComparisonHeadline>
            <ComparisonList>
              <ComparisonListItem>Code und Firmendaten liegen auf einzelnen Laptops</ComparisonListItem>
              <ComparisonListItem>Zugangsdaten stehen im Quelltext oder in einer Excel-Liste</ComparisonListItem>
              <ComparisonListItem>Jeder installiert Pakete direkt aus dem Internet</ComparisonListItem>
              <ComparisonListItem>Die Tabelle wird per Mail verschickt, zehn Versionen im Umlauf</ComparisonListItem>
              <ComparisonListItem>Die IT weiß nicht, welche Tools es überhaupt gibt</ComparisonListItem>
            </ComparisonList>
          </BeforeCard>
          <AfterCard>
            <ComparisonHeadline>Mit der App-Werkstatt</ComparisonHeadline>
            <ComparisonList>
              <ComparisonListItem>Gebaut wird im Container, Code liegt in Ihrem Git</ComparisonListItem>
              <ComparisonListItem>Schlüssel liegen im Tresor, je App getrennt</ComparisonListItem>
              <ComparisonListItem>Pakete nur aus einer geprüften Paketquelle</ComparisonListItem>
              <ComparisonListItem>Eine App hinter dem Firmen-Login, für alle Freigegebenen</ComparisonListItem>
              <ComparisonListItem>Jede App, jeder Nutzer und jede Prüfung in einer Übersicht</ComparisonListItem>
            </ComparisonList>
          </AfterCard>
        </ComparisonCard>
      </ContentWrapper>

      {/* ── Fachabteilung ────────────────────────────────────────────────── */}
      <ContentWrapper>
        <FeatureRow>
          <FeatureRow.Text>
            <FeatureRow.Label>
              <UserCheck /> Für die Fachabteilung
            </FeatureRow.Label>
            <Typo.H2>Beschreiben, was man braucht. Programmieren muss niemand.</Typo.H2>
            <Typo.Paragraph>
              Der Einkauf schreibt in eigenen Worten, was die App können soll. Claude Code macht daraus einen Plan, baut die App und testet sie mit Beispieldaten. Login, Datenbank und Betrieb liefert die Plattform mit.
            </Typo.Paragraph>
            <FeatureRow.Points>
              <FeatureRow.Point>Auswertungen, Rechner, Tracker und kleine Workflows</FeatureRow.Point>
              <FeatureRow.Point>Zugriff für Kollegen beantragen statt Tabellen mailen</FeatureRow.Point>
              <FeatureRow.Point>Änderungen per Satz: „Bitte noch eine Spalte für das Lieferdatum“</FeatureRow.Point>
            </FeatureRow.Points>
          </FeatureRow.Text>
          <FeatureRow.Media>
            <AppEntstehtMock />
          </FeatureRow.Media>
        </FeatureRow>
      </ContentWrapper>

      {/* ── Was die Plattform übernimmt ──────────────────────────────────── */}
      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.Headline>Die Abteilung kümmert sich um ihre App. Um den Rest kümmert sich die Plattform.</IntroBox.Headline>
          <IntroBox.Paragraph>
            Wer eine App baut, muss nicht wissen, was ein SSO-Proxy oder ein Container-Image ist. Diese Bausteine setzt die App-Werkstatt bei jeder App automatisch um.
          </IntroBox.Paragraph>
        </IntroBox>
        <ProseColumns cols={3}>
          <ProseColumns.Item title={<IconTitle icon={Lock}>Login und Freigaben</IconTitle>}>
            Jede App sitzt hinter Ihrem Firmen-Login, etwa Microsoft Entra ID. Wer nicht freigegeben ist, sieht eine Sperrseite.
          </ProseColumns.Item>
          <ProseColumns.Item title={<IconTitle icon={ShieldCheck}>Prüfung vor jedem Release</IconTitle>}>
            Secrets, Pakete, Code und Container werden vor jeder Veröffentlichung gescannt. Ein kritischer Fund stoppt den Release.
          </ProseColumns.Item>
          <ProseColumns.Item title={<IconTitle icon={KeyRound}>Schlüssel im Tresor</IconTitle>}>
            Passwörter und API-Schlüssel liegen je App getrennt im Tresor. Weder Mitarbeiter noch Claude lesen sie im Klartext.
          </ProseColumns.Item>
          <ProseColumns.Item title={<IconTitle icon={Plug}>Firmendaten über Connectoren</IconTitle>}>
            ERP, CRM oder SharePoint nur über freigegebene Schnittstellen, jeder Zugriff einzeln von der IT bestätigt.
          </ProseColumns.Item>
          <ProseColumns.Item title={<IconTitle icon={Database}>Datenbank und Betrieb</IconTitle>}>
            Jede App bekommt Speicher, eigenes Netz und feste Ressourcen. Updates, Backups und Monitoring laufen zentral.
          </ProseColumns.Item>
          <ProseColumns.Item title={<IconTitle icon={Gauge}>Budget je Team</IconTitle>}>
            Limits in Euro je Team über das Private Claude AI Gateway. Ist das Budget aufgebraucht, stoppt das Gateway weitere Aufrufe.
          </ProseColumns.Item>
        </ProseColumns>
      </ContentWrapper>

      {/* ── Für die IT ───────────────────────────────────────────────────── */}
      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.PreHeadline>Für die IT</IntroBox.PreHeadline>
          <IntroBox.Headline>Sie setzen die Regeln. Die Plattform setzt sie bei jeder App durch.</IntroBox.Headline>
        </IntroBox>
        <div className="mt-12 space-y-24">
          <FeatureRow id="arbeitsplatz">
            <FeatureRow.Text>
              <FeatureRow.Label>
                <Container /> Arbeitsplatz
              </FeatureRow.Label>
              <Typo.H3>Gebaut wird im Container, nie auf dem Laptop</Typo.H3>
              <Typo.Paragraph>
                Claude Code arbeitet in einem Arbeitsplatz-Container, den Sie nach Ihren Vorgaben konfigurieren. Mitarbeiter verbinden sich per Browser oder VS Code. Code und Daten verlassen den Container nicht.
              </Typo.Paragraph>
              <FeatureRow.Points>
                <FeatureRow.Point>Netz nur zum Gateway und zur internen Paketquelle</FeatureRow.Point>
                <FeatureRow.Point>Keine Rechte auf Produktivsysteme</FeatureRow.Point>
                <FeatureRow.Point>Feste Grenzen für CPU und Speicher</FeatureRow.Point>
              </FeatureRow.Points>
            </FeatureRow.Text>
            <FeatureRow.Media>
              <CodeWindow language="bash" title="arbeitsplatz · einkauf">
                {WORKSPACE}
              </CodeWindow>
            </FeatureRow.Media>
          </FeatureRow>

          <FeatureRow id="pruefung" reverse>
            <FeatureRow.Text>
              <FeatureRow.Label>
                <ShieldCheck /> Prüfung
              </FeatureRow.Label>
              <Typo.H3>Ob eine App live geht, entscheidet die Prüfung</Typo.H3>
              <Typo.Paragraph>
                Vor jeder Veröffentlichung laufen fünf Prüfungen mit etablierten Open-Source-Scannern. Bei einem blockierenden Fund bleibt die App offline, Claude behebt die Stelle und reicht neu ein.
              </Typo.Paragraph>
              <FeatureRow.Points>
                <FeatureRow.Point>Secret-Scan, Abhängigkeiten, Code-Analyse, Image, Rechte</FeatureRow.Point>
                <FeatureRow.Point>Schwellen nach Ihren Vorgaben</FeatureRow.Point>
                <FeatureRow.Point>Jeder Lauf im Audit-Protokoll</FeatureRow.Point>
              </FeatureRow.Points>
            </FeatureRow.Text>
            <FeatureRow.Media>
              <PruefprotokollMock />
            </FeatureRow.Media>
          </FeatureRow>

          <FeatureRow id="tresor">
            <FeatureRow.Text>
              <FeatureRow.Label>
                <KeyRound /> Schlüssel
              </FeatureRow.Label>
              <Typo.H3>Zugangsdaten nie im Code</Typo.H3>
              <Typo.Paragraph>
                API-Schlüssel und Connection Strings liegen im Tresor, die App lädt sie erst zur Laufzeit. Auch Claude bekommt sie nie zu sehen.
              </Typo.Paragraph>
            </FeatureRow.Text>
            <FeatureRow.Media>
              <TresorMock />
            </FeatureRow.Media>
          </FeatureRow>

          <FeatureRow id="freigaben" reverse>
            <FeatureRow.Text>
              <FeatureRow.Label>
                <UserCheck /> Freigaben
              </FeatureRow.Label>
              <Typo.H3>Wer welche App sieht, entscheidet Ihre IT</Typo.H3>
              <Typo.Paragraph>
                Zuerst sieht nur, wer die App gebaut hat. Weitere Abteilungen beantragen Zugriff, die IT gibt einzeln frei, wie im bestehenden Berechtigungskonzept.
              </Typo.Paragraph>
            </FeatureRow.Text>
            <FeatureRow.Media>
              <FreigabenMock />
            </FeatureRow.Media>
          </FeatureRow>

          <FeatureRow id="gateway">
            <FeatureRow.Text>
              <FeatureRow.Label>
                <ServerCog /> Modelle und Kosten
              </FeatureRow.Label>
              <Typo.H3>Claude läuft über Ihr Gateway in Frankfurt</Typo.H3>
              <Typo.Paragraph>
                Jeder Modellaufruf geht über das Private Claude AI Gateway auf AWS Bedrock in der EU, mit AVV, Protokoll und Limits in Euro je Team. Kein Training mit Ihren Daten.
              </Typo.Paragraph>
              <InternalLink href="/managed-claude/wie-es-funktioniert">So funktioniert das Gateway</InternalLink>
            </FeatureRow.Text>
            <FeatureRow.Media>
              <BudgetMock />
            </FeatureRow.Media>
          </FeatureRow>
        </div>
      </ContentWrapper>

      {/* ── Ablauf ───────────────────────────────────────────────────────── */}
      <ContentWrapper colorScheme="gray-light" id="ablauf" bodyWidth="small">
        <IntroBox textCentered>
          <IntroBox.PreHeadline>So funktioniert es</IntroBox.PreHeadline>
          <IntroBox.Headline>Vom ersten Satz zur App im Firmennetz</IntroBox.Headline>
        </IntroBox>
        <TimelineAsSteps>
          <TimelineAsStepsStep value={1}>
            <Typo.H4>Beschreiben</Typo.H4>
            <Typo.Paragraph>Die Fachabteilung schreibt auf Deutsch, was sie braucht. Kein Pflichtenheft, Claude erstellt zuerst einen Plan.</Typo.Paragraph>
          </TimelineAsStepsStep>
          <TimelineAsStepsStep value={2}>
            <Typo.H4>Bauen</Typo.H4>
            <Typo.Paragraph>Claude Code baut und testet die App im Arbeitsplatz-Container, mit Beispieldaten und Paketen aus der internen Quelle.</Typo.Paragraph>
          </TimelineAsStepsStep>
          <TimelineAsStepsStep value={3}>
            <Typo.H4>Prüfen</Typo.H4>
            <Typo.Paragraph>Fünf automatische Prüfungen vor jedem Release. Ein blockierender Fund stoppt die Veröffentlichung.</Typo.Paragraph>
          </TimelineAsStepsStep>
          <TimelineAsStepsStep value={4}>
            <Typo.H4>Veröffentlichen</Typo.H4>
            <Typo.Paragraph>Die App läuft hinter Ihrem Firmen-Login, zunächst nur für das eigene Team.</Typo.Paragraph>
          </TimelineAsStepsStep>
          <TimelineAsStepsStep value={5}>
            <Typo.H4>Überblick behalten</Typo.H4>
            <Typo.Paragraph>Die IT sieht alle Apps, Besitzer, Freigaben und Prüfergebnisse an einer Stelle, mit Kontingenten je Team.</Typo.Paragraph>
          </TimelineAsStepsStep>
        </TimelineAsSteps>
      </ContentWrapper>

      {/* ── Verantwortung ────────────────────────────────────────────────── */}
      <ContentWrapper>
        <IntroBox textCentered>
          <IntroBox.Headline>Wer sich um was kümmert</IntroBox.Headline>
        </IntroBox>
        <DataTable>
          <DataTable.Head>
            <DataTable.Row>
              <DataTable.HeaderCell>Baustein</DataTable.HeaderCell>
              <DataTable.HeaderCell>Läuft</DataTable.HeaderCell>
              <DataTable.HeaderCell>Zuständig</DataTable.HeaderCell>
            </DataTable.Row>
          </DataTable.Head>
          <DataTable.Body>
            <DataTable.Row>
              <DataTable.Cell bold>Private Claude AI Gateway</DataTable.Cell>
              <DataTable.Cell>AWS Frankfurt</DataTable.Cell>
              <DataTable.Cell>Bluebatch betreibt</DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row>
              <DataTable.Cell bold>Arbeitsplatz-Container</DataTable.Cell>
              <DataTable.Cell>Ihre Umgebung oder AWS Frankfurt</DataTable.Cell>
              <DataTable.Cell>Bluebatch, inklusive Support</DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row>
              <DataTable.Cell bold>Prüfung vor dem Release</DataTable.Cell>
              <DataTable.Cell>Ihre Umgebung</DataTable.Cell>
              <DataTable.Cell>Bluebatch konfiguriert nach Ihren Regeln</DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row>
              <DataTable.Cell bold>Git, Tresor, Apps</DataTable.Cell>
              <DataTable.Cell>Ihre Umgebung</DataTable.Cell>
              <DataTable.Cell>Ihre IT, mit Support von Bluebatch</DataTable.Cell>
            </DataTable.Row>
            <DataTable.Row>
              <DataTable.Cell bold>Regeln und Freigaben</DataTable.Cell>
              <DataTable.Cell>Übersicht der IT</DataTable.Cell>
              <DataTable.Cell>Ihre IT</DataTable.Cell>
            </DataTable.Row>
          </DataTable.Body>
        </DataTable>
      </ContentWrapper>

      {/* ── Zwei Wege ────────────────────────────────────────────────────── */}
      <ContentWrapper colorScheme="gray-light">
        <IntroBox textCentered>
          <IntroBox.Headline>Die Abteilung baut selbst. Wird es größer, bauen wir mit.</IntroBox.Headline>
        </IntroBox>
        <SimpleGrid cols={2} className="gap-6">
          <OfferCard
            href="/managed-claude/coaching"
            title="Die Fachabteilung baut selbst"
            description="Für Auswertungen, Rechner und Tracker einer Abteilung. Im Coaching lernt das Team an einer App aus dem eigenen Alltag, wie es mit Claude Code sicher zum Ergebnis kommt."
            linkLabel="Zum Coaching"
          />
          <OfferCard
            href="/contact"
            title="Bluebatch baut mit"
            description="Für Apps, die an ERP oder DMS sollen oder mehr Logik brauchen. Unsere Engineers entwickeln gemeinsam mit der Abteilung auf derselben Plattform, mit derselben Prüfung."
            linkLabel="Projekt besprechen"
          />
        </SimpleGrid>
      </ContentWrapper>

      {/* ── Voraussetzungen und Grenzen ──────────────────────────────────── */}
      <ContentWrapper>
        <SimpleGrid cols={2} className="gap-12">
          <div>
            <Typo.H3>Was Sie mitbringen</Typo.H3>
            <ProseColumns cols={2} className="mt-6">
              <ProseColumns.Item title={<IconTitle icon={UserCheck}>Firmen-Login</IconTitle>}>
                Microsoft Entra ID, Google Workspace oder ein anderer Identitätsanbieter.
              </ProseColumns.Item>
              <ProseColumns.Item title={<IconTitle icon={Boxes}>Eine Umgebung</IconTitle>}>
                Eigener Kubernetes-Cluster oder ein Bereich bei AWS in Frankfurt, den wir für Sie aufbauen.
              </ProseColumns.Item>
              <ProseColumns.Item title={<IconTitle icon={Package}>Git-Plattform</IconTitle>}>
                GitHub, GitLab oder Azure DevOps.
              </ProseColumns.Item>
              <ProseColumns.Item title={<IconTitle icon={LayoutDashboard}>Eine erste Abteilung</IconTitle>}>
                Ein Team mit einem konkreten Problem, das zuerst baut.
              </ProseColumns.Item>
            </ProseColumns>
          </div>
          <div>
            <Typo.H3>Wofür die Plattform nicht gedacht ist</Typo.H3>
            <ul className="mt-6 space-y-5 text-gray-700">
              <li>
                <strong className="text-gray-900">Kernsysteme ersetzen.</strong> Die App-Werkstatt ist für Werkzeuge rund um ERP und DMS, nicht für deren Ablösung.
              </li>
              <li>
                <strong className="text-gray-900">Fachliche Abnahme.</strong> Die Prüfung findet Sicherheitsmuster. Ob eine App richtig rechnet, prüft die Abteilung.
              </li>
              <li>
                <strong className="text-gray-900">Große Datenmengen.</strong> Für viele gleichzeitige Schreibzugriffe braucht es eine eigene Datenbank, die wir dann mit anbinden.
              </li>
            </ul>
          </div>
        </SimpleGrid>
      </ContentWrapper>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <ContentWrapper colorScheme="gray-light" bodyWidth="small">
        <FaqContainer
          headline="Die Fragen der IT-Leitung"
          intro="Die Abteilung will eine App. Die IT will wissen, was danach passiert."
          faqs={[
            {
              question: "Wer prüft den Code, den Claude schreibt?",
              answer: "Die automatische Prüfung bei jedem Release: Secrets, verwundbare Pakete, unsicherer Code, Container-Image und Rechte. Ein blockierender Fund stoppt die Veröffentlichung, bis er behoben ist.",
            },
            {
              question: "Wo liegen Code und Daten?",
              answer: "Git, Container, Datenbank und Tresor laufen in Ihrer Umgebung oder in einem eigenen Bereich bei AWS in Frankfurt. Nach außen gehen nur die Modellaufrufe, und die laufen über das Private Claude AI Gateway.",
            },
            {
              question: "Wer darf eine App sehen?",
              answer: "Zuerst nur, wer sie gebaut hat. Weitere Freigaben gibt Ihre IT einzeln frei. Der Login über Ihren Identitätsanbieter sitzt vor der App, sie selbst braucht keinen eigenen Login-Code.",
            },
            {
              question: "Was kosten die Modellaufrufe?",
              answer: "Das Gateway setzt ein Budget in Euro je Team und je App durch und zeigt die Kosten je Modell. Ist das Budget aufgebraucht, blockiert es weitere Aufrufe.",
            },
            {
              question: "Müssen unsere Mitarbeiter programmieren können?",
              answer: "Nein. Sie beschreiben, was sie brauchen, und prüfen das Ergebnis. Wer schneller sicher werden will, lernt es im Coaching an einer App aus dem eigenen Alltag.",
            },
          ]}
        />
      </ContentWrapper>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <ContentWrapper colorScheme="primary-darker">
        <IntroBox dark textCentered>
          <IntroBox.Headline>Welche Abteilung baut zuerst?</IntroBox.Headline>
          <IntroBox.Paragraph>
            Im Technik-Gespräch klären wir in 30 Minuten Ihre Umgebung, den Firmen-Login und die erste Abteilung. Sie sprechen mit einem Engineer, nicht mit dem Vertrieb.
          </IntroBox.Paragraph>
        </IntroBox>
        <div className="flex justify-center">
          <ContactButton size="lg">Technik-Gespräch buchen</ContactButton>
        </div>
      </ContentWrapper>
    </>
  );
}

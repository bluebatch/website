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
  slug: "claude-agent-sdk",
  author: "Max Hänsel",
  date: "2026-12-25",
  image: "/blog/claude-agent-sdk/konzept.png",
  tags: ["ki", "development", "automatisierung", "grosshandel"] as BlogTagId[],
  publish: true,
};

const description =
  "Claude Agent SDK auf Deutsch erklärt: Tutorial in Python mit eigenem ERP-Werkzeug, Rechten, Kosten, Abo-Regeln und Betrieb in der EU über AWS Bedrock.";

export const metadata: Metadata = {
  title: "Claude Agent SDK: Tutorial auf Deutsch | Bluebatch",
  description,
  openGraph: {
    title: "Claude Agent SDK: Tutorial auf Deutsch mit eigenem Agenten",
    description,
    type: "article",
    locale: "de_DE",
    siteName: "Bluebatch",
    images: [
      {
        url: "/blog/claude-agent-sdk/konzept.png",
        width: 1200,
        height: 675,
        alt: "Schaubild: Ihr Programm gibt eine Aufgabe an das Claude Agent SDK, Claude plant, ruft Werkzeuge auf und liefert ein Ergebnis",
      },
    ],
  },
  alternates: {
    canonical: "/blog/claude-agent-sdk",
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

const SDK_DOCS = "https://code.claude.com/docs/en/agent-sdk";

const SRC = {
  overview: `${SDK_DOCS}/overview`,
  quickstart: `${SDK_DOCS}/quickstart`,
  migration: `${SDK_DOCS}/migration-guide`,
  tools: `${SDK_DOCS}/custom-tools`,
  permissions: `${SDK_DOCS}/permissions`,
  loop: `${SDK_DOCS}/agent-loop`,
  sessions: `${SDK_DOCS}/sessions`,
  hooks: `${SDK_DOCS}/hooks`,
  subagents: `${SDK_DOCS}/subagents`,
  mcp: `${SDK_DOCS}/mcp`,
  features: `${SDK_DOCS}/claude-code-features`,
  hosting: `${SDK_DOCS}/hosting`,
  secure: `${SDK_DOCS}/secure-deployment`,
  bedrock: "https://code.claude.com/docs/en/amazon-bedrock",
  dataUsage: "https://code.claude.com/docs/en/data-usage",
  monitoring: "https://code.claude.com/docs/en/monitoring-usage",
  legal: "https://code.claude.com/docs/en/legal-and-compliance",
  rename:
    "https://www.anthropic.com/engineering/building-agents-with-the-claude-agent-sdk",
  modelCard:
    "https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-anthropic-claude-sonnet-5-5.html",
  pricing: "https://platform.claude.com/docs/en/about-claude/pricing",
  plan: "https://support.claude.com/en/articles/15036540",
  credits: "https://support.claude.com/en/articles/17154008",
};

const INSTALL = `python3 -m venv .venv
source .venv/bin/activate
pip install claude-agent-sdk
export ANTHROPIC_API_KEY=ihr-schluessel`;

const REQUEST = `Guten Tag, wir brauchen 40 Stück Winkel 90 Grad (Art. W-100)
und 10 Stück Schelle 32 mm (Art. S-320). Bitte um Angebot.`;

const AGENT = `import asyncio
from typing import Any

from claude_agent_sdk import (
    ClaudeAgentOptions,
    ResultMessage,
    create_sdk_mcp_server,
    query,
    tool,
)

# Ersatz für Ihr ERP: im Betrieb steht hier eine Datenbankabfrage
ARTIKEL = {
    "W-100": {"name": "Winkel 90 Grad", "preis_cent": 249, "bestand": 25},
    "S-320": {"name": "Schelle 32 mm", "preis_cent": 180, "bestand": 400},
}


@tool(
    "artikel_nachschlagen",
    "Liefert Name, Preis in Cent und Bestand zu einer Artikelnummer",
    {"artikelnummer": str},
)
async def artikel_nachschlagen(args: dict[str, Any]) -> dict[str, Any]:
    nummer = args["artikelnummer"]
    artikel = ARTIKEL.get(nummer)
    if artikel is None:
        return {
            "content": [{"type": "text", "text": f"{nummer} nicht gefunden"}],
            "is_error": True,
        }
    return {"content": [{"type": "text", "text": str(artikel)}]}


erp = create_sdk_mcp_server(name="erp", version="1.0.0", tools=[artikel_nachschlagen])

options = ClaudeAgentOptions(
    system_prompt=(
        "Du prüfst Kundenanfragen im Großhandel. Schlage jede Artikelnummer "
        "im ERP nach. Erfinde keine Preise. Melde fehlenden Bestand."
    ),
    model="sonnet",
    cwd="auftraege",
    tools=["Read", "Glob"],
    mcp_servers={"erp": erp},
    allowed_tools=["mcp__erp__artikel_nachschlagen"],
    permission_mode="dontAsk",
    setting_sources=[],
    settings='{"cleanupPeriodDays": 30}',
    env={"CLAUDE_CODE_DISABLE_AUTO_MEMORY": "1"},
    max_turns=15,
    max_budget_usd=0.50,
)


async def main() -> None:
    try:
        async for message in query(
            prompt="Prüfe anfrage-001.txt und erstelle eine Tabelle mit "
            "Menge, Einzelpreis, Summe und Lieferbarkeit.",
            options=options,
        ):
            if isinstance(message, ResultMessage):
                if message.subtype == "success" and not message.is_error:
                    print(message.result)
                print("Status:", message.subtype, "Fehler:", message.is_error)
                print("Geschätzte Kosten in USD:", message.total_cost_usd)
    except Exception as fehler:
        print("Abgebrochen:", fehler)


asyncio.run(main())`;

const BEDROCK = `export CLAUDE_CODE_USE_BEDROCK=1
export AWS_REGION=eu-central-1
export ANTHROPIC_BEDROCK_REGION_PREFIX=eu
export ANTHROPIC_DEFAULT_SONNET_MODEL=eu.anthropic.claude-sonnet-5-5`;

export default function Page() {
  return (
    <>
      <BlogHero>
        <BlogHero.Headline>
          Claude Agent SDK: Tutorial auf Deutsch mit eigenem Agenten in Python
        </BlogHero.Headline>

        <GeoSummary>
          Das Claude Agent SDK ist eine Bibliothek von Anthropic für Python und
          TypeScript. Sie bringt die Arbeitsschleife und die Werkzeuge von
          Claude Code in eigene Programme. Ein Agent liest damit Dateien, ruft
          Ihre Funktionen auf und erledigt Aufgaben in mehreren Schritten. Mit
          API-Schlüssel zahlen Sie den Tokenverbrauch. Der Betrieb in der EU ist
          über Amazon Bedrock möglich.
        </GeoSummary>

        <BlogHero.Meta>
          <BlogHero.Author
            image="/mh-small.webp"
            linkedIn="https://www.linkedin.com/in/maximilianhaensel/"
          >
            Max Hänsel
          </BlogHero.Author>
          <BlogHero.ReadTime>11 Min. Lesezeit</BlogHero.ReadTime>
          <BlogHero.Date dateTime="2026-12-25">25. Dezember 2026</BlogHero.Date>
        </BlogHero.Meta>

        <BlogHero.Image
          src="/blog/claude-agent-sdk/konzept.png"
          alt="Schaubild: Ihr Programm gibt eine Aufgabe an das Claude Agent SDK. Claude plant den nächsten Schritt, ruft ein Werkzeug wie Datei lesen oder Artikel nachschlagen auf, wertet das Ergebnis aus und wiederholt das, bis das Ergebnis an Ihr Programm zurückgeht."
        />
      </BlogHero>

      <BlogLayout meta={metaCustom} metadata={metadata}>
        <BlogLayout.Content>
          <div>
            <Typo.H2 id="kurzfassung">Kurzfassung</Typo.H2>
            <Typo.Paragraph>
              Mit dem Claude Agent SDK bauen Sie einen Agenten, der in Ihrer
              eigenen Software läuft statt in einem Chatfenster. Dieses Tutorial
              führt in fünf Schritten zu einem Beispiel aus dem Großhandel: Der
              Agent liest eine Kundenanfrage, schlägt Artikel nach und meldet
              Preise und Lieferbarkeit.
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>Voraussetzung:</strong> Python ab 3.10 oder Node.js ab
                18.14. Claude Code ist bei den meisten Installationen{" "}
                <Ext href={SRC.quickstart}>schon im Paket enthalten</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Eigene Systeme:</strong> Eine Python-Funktion genügt, um
                dem Agenten Zugriff auf Ihr ERP zu geben.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Grenzen:</strong> Rechte, Rundenzahl und Budget legen
                Sie im Code fest. Für Runden und Budget gibt es ohne Angabe{" "}
                <Ext href={SRC.loop}>kein Limit</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>EU:</strong> Über Amazon Bedrock läuft derselbe Code mit
                einem EU-Profil. Sie brauchen ein freigeschaltetes AWS-Konto und
                einige Umgebungsvariablen.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="was-ist-das">Was ist das Claude Agent SDK?</Typo.H2>
            <Typo.Paragraph>
              Ein Agent ist ein Programm, das seine Schritte selbst plant und
              Werkzeuge aufruft. Das SDK liefert dafür{" "}
              <Ext href={SRC.overview}>
                dieselben Werkzeuge, dieselbe Arbeitsschleife und dieselbe
                Kontextverwaltung wie Claude Code
              </Ext>
              . Eingebaut sind unter anderem das Lesen und Ändern von Dateien,
              das Ausführen von Befehlen und die Websuche. Was Claude Code
              selbst ist, erklärt unser Beitrag{" "}
              <Link href="/blog/was-ist-claude-code" className={linkClass}>
                Was ist Claude Code?
              </Link>
            </Typo.Paragraph>
            <Typo.Paragraph>
              Bis September 2025 hieß das Paket Claude Code SDK. Anthropic hat
              es <Ext href={SRC.rename}>umbenannt</Ext>, weil es sich auch für
              Agenten eignet, die nichts mit Programmieren zu tun haben. Die
              Pakete heißen heute{" "}
              <Ext href={SRC.migration}>
                claude-agent-sdk für Python und @anthropic-ai/claude-agent-sdk
                für TypeScript
              </Ext>
              . Ältere Anleitungen nennen noch die alten Namen.
            </Typo.Paragraph>
            <Typo.H3>So arbeitet die Schleife</Typo.H3>
            <Typo.Paragraph>
              Jeder Lauf folgt <Ext href={SRC.loop}>demselben Ablauf</Ext>:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Claude bekommt Ihre Aufgabe und die Liste der Werkzeuge.
              </Typo.ListItem>
              <Typo.ListItem>
                Claude antwortet mit Text, mit einem Werkzeugaufruf oder mit
                beidem.
              </Typo.ListItem>
              <Typo.ListItem>
                Das SDK führt das Werkzeug aus und gibt das Ergebnis an Claude
                zurück.
              </Typo.ListItem>
              <Typo.ListItem>
                Das wiederholt sich, bis Claude kein Werkzeug mehr braucht. Dann
                kommt das Endergebnis mit Status, Verbrauch und geschätzten
                Kosten.
              </Typo.ListItem>
            </Typo.List>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="vergleich">
              Agent SDK, Claude Code, Claude API oder Managed Agents?
            </Typo.H2>
            <Typo.Paragraph>
              Anthropic bietet mehrere Wege zu Agenten. Sie unterscheiden sich
              vor allem darin,{" "}
              <Ext href={SRC.overview}>wer den Agenten betreibt</Ext>:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Sie wollen</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Passt</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Wer betreibt die Schleife
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Einen Agenten in eigene Software einbauen
                  </DataTable.Cell>
                  <DataTable.Cell>Claude Agent SDK</DataTable.Cell>
                  <DataTable.Cell>Sie, in Ihrem eigenen Prozess</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Im Terminal entwickeln oder Einzelaufgaben starten
                  </DataTable.Cell>
                  <DataTable.Cell>Claude Code</DataTable.Cell>
                  <DataTable.Cell>Claude Code auf Ihrem Rechner</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Das Modell direkt ansprechen
                  </DataTable.Cell>
                  <DataTable.Cell>Claude API mit Client SDK</DataTable.Cell>
                  <DataTable.Cell>Ihr eigener Code</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Den Agenten betreiben lassen
                  </DataTable.Cell>
                  <DataTable.Cell>Managed Agents</DataTable.Cell>
                  <DataTable.Cell>Anthropic</DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Unsere Faustregel: Soll Claude nur eine E-Mail einordnen oder ein
              Dokument zusammenfassen, reicht ein Aufruf der{" "}
              <Link href="/managed-claude/claude-api" className={linkClass}>
                Claude API für Unternehmen
              </Link>
              . Das Agent SDK lohnt sich, wenn mehrere Schritte und Werkzeuge
              nötig sind und die Reihenfolge vorher nicht feststeht. Die
              gehostete Variante beschreibt unser Beitrag zu{" "}
              <Link
                href="/blog/claude-managed-agents-aws"
                className={linkClass}
              >
                Claude Managed Agents auf AWS
              </Link>
              .
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="tutorial">
              Tutorial: ein Agent für Kundenanfragen
            </Typo.H2>
            <Typo.Paragraph>
              Das Beispiel ist bewusst klein. Der Agent darf lesen und
              nachschlagen, aber nichts verändern. Das ist ein guter erster
              Schritt für jedes Projekt mit echten Daten.
            </Typo.Paragraph>

            <Typo.H3>Schritt 1: Claude Agent SDK installieren</Typo.H3>
            <Typo.Paragraph>
              Legen Sie einen Projektordner an, zum Beispiel agent-demo, und
              installieren Sie das Paket in einer virtuellen Umgebung. Die
              Befehle gelten für macOS und Linux.
            </Typo.Paragraph>
            <CodeBlock language="bash" fileName="Terminal">
              {INSTALL}
            </CodeBlock>
            <Typo.Paragraph>
              Den Schlüssel erstellen Sie in der Claude Console. Das SDK liest
              ihn aus der Umgebung.{" "}
              <Ext href={SRC.quickstart}>
                Eine .env-Datei lädt es nicht von selbst.
              </Ext>{" "}
              Für TypeScript installieren Sie stattdessen
              @anthropic-ai/claude-agent-sdk über npm. Die Optionen aus dem
              Beispiel heißen dort fast gleich, etwa allowedTools statt
              allowed_tools. Ein Unterschied: env ersetzt in TypeScript{" "}
              <Ext href={SRC.hosting}>die ganze Umgebung</Ext>, übergeben Sie
              deshalb auch process.env.
            </Typo.Paragraph>

            <Typo.H3>Schritt 2: Eine Testanfrage anlegen</Typo.H3>
            <CodeBlock language="text" fileName="auftraege/anfrage-001.txt">
              {REQUEST}
            </CodeBlock>

            <Typo.H3>
              Schritt 3: Den Agenten mit eigenem Werkzeug schreiben
            </Typo.H3>
            <Typo.Paragraph>
              Ein eigenes Werkzeug ist eine Funktion mit{" "}
              <Ext href={SRC.tools}>Name, Beschreibung und Eingabeschema</Ext>.
              Claude liest die Beschreibung und entscheidet danach, wann es die
              Funktion aufruft. Sie läuft in Ihrem eigenen Programm, ein
              getrennter Server ist nicht nötig.
            </Typo.Paragraph>
            <CodeBlock language="python" fileName="agent.py">
              {AGENT}
            </CodeBlock>

            <Typo.H3>Schritt 4: Die Optionen verstehen</Typo.H3>
            <Typo.Paragraph>
              Fast die ganze Sicherheit steckt in ClaudeAgentOptions. Diese
              Zeilen sollten Sie kennen:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Option</DataTable.HeaderCell>
                  <DataTable.HeaderCell>
                    Wirkung im Beispiel
                  </DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>tools</DataTable.Cell>
                  <DataTable.Cell>
                    Von den eingebauten Werkzeugen sieht Claude nur Read und
                    Glob. Schreiben und Bash gibt es nicht.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>allowed_tools</DataTable.Cell>
                  <DataTable.Cell>
                    Gibt das ERP-Werkzeug vorab frei. Die Option sperrt nichts,
                    sie erteilt nur Freigaben.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    permission_mode=&quot;dontAsk&quot;
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Was eine Freigabe bräuchte und keine hat, wird abgelehnt.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>setting_sources=[]</DataTable.Cell>
                  <DataTable.Cell>
                    Der Agent übernimmt{" "}
                    <Ext href={SRC.features}>
                      keine Benutzer- und Projekteinstellungen
                    </Ext>{" "}
                    vom Rechner. Zentrale Richtlinien der IT gelten weiter.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>settings</DataTable.Cell>
                  <DataTable.Cell>
                    Setzt die Aufbewahrung lokaler Protokolle auf 30 Tage.
                  </DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    max_turns, max_budget_usd
                  </DataTable.Cell>
                  <DataTable.Cell>
                    Der Lauf endet nach 15 Runden oder etwa 0,50 $. Das Budget
                    ist eine Schätzung und kann leicht überschritten werden.
                  </DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Achten Sie auf den Unterschied zwischen tools und allowed_tools.
              Wer nur allowed_tools setzt, entfernt damit{" "}
              <Ext href={SRC.permissions}>kein einziges Werkzeug</Ext>. Und wer
              Read dort einträgt, gibt das Lesen auch außerhalb des
              Arbeitsordners frei. Im Beispiel fehlt Read deshalb in der Liste:
              Dateien im Arbeitsordner darf der Agent ohnehin lesen.
            </Typo.Paragraph>

            <Typo.H3>Schritt 5: Starten und Grenzen testen</Typo.H3>
            <Typo.Paragraph>
              Starten Sie den Agenten mit <strong>python agent.py</strong>. Bei
              40 bestellten Winkeln und einem Bestand von 25 sollte er melden,
              dass die Menge nicht vollständig lieferbar ist. Prüfen Sie immer
              auch das Feld is_error: Scheitert die Anfrage an die API, lautet
              der Status <Ext href={SRC.loop}>trotzdem success</Ext>. Bei
              erreichtem Limit wirft query() nach dem Ergebnis einen Fehler,
              deshalb steht der Aufruf in einem try-Block.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Wir haben die Grenzen mit Version 0.2.205 des Python-Pakets
              geprüft. Dafür haben wir das Modell durch eine simulierte Antwort
              ersetzt, die gezielt verbotene Aktionen anfordert:
            </Typo.Paragraph>
            <BlogImage
              src="/blog/claude-agent-sdk/rechtetest.png"
              alt="Ergebnis des Rechtetests in vier Zeilen: Anfrage im Arbeitsordner lesen erlaubt, Artikel im ERP nachschlagen erlaubt, Datei außerhalb des Ordners lesen abgelehnt, Befehl mit Bash ausführen nicht verfügbar."
              width={1200}
              height={675}
            />
            <Typo.Paragraph>
              So ein Test gehört in jedes Agentenprojekt. Er zeigt, was
              passiert, wenn das Modell etwas Falsches versucht, und nicht nur,
              was im Normalfall passiert.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="eu-bedrock">
              Claude Agent SDK in der EU betreiben: AWS Bedrock
            </Typo.H2>
            <Typo.Paragraph>
              Für Kundendaten zählt, wo das Modell rechnet. Das SDK unterstützt
              Amazon Bedrock direkt. Der Python-Code bleibt gleich. Einmalig
              füllen Sie je AWS-Konto{" "}
              <Ext href={SRC.bedrock}>
                das Formular zum Anwendungsfall aus und vergeben die IAM-Rechte
              </Ext>
              . Danach setzen Sie AWS-Zugangsdaten und diese Variablen:
            </Typo.Paragraph>
            <CodeBlock
              language="bash"
              fileName="Umgebung für Bedrock in Frankfurt"
            >
              {BEDROCK}
            </CodeBlock>
            <Typo.Paragraph>
              Mit dem EU-Profil von Sonnet 5.5 bleibt eine Anfrage aus Frankfurt
              in{" "}
              <Ext href={SRC.modelCard}>
                sechs EU-Regionen: Frankfurt, Stockholm, Mailand, Spanien,
                Irland und Paris
              </Ext>
              . Legen Sie das Modell so fest wie oben. Ohne feste Kennung können
              Anfragen in einzelnen Fällen{" "}
              <Ext href={SRC.bedrock}>über ein globales Profil</Ext> laufen. In
              unserem Test gingen mit diesen Einstellungen alle Aufrufe an
              Kennungen mit eu. am Anfang.
            </Typo.Paragraph>
            <Typo.Paragraph>
              Das ändert sich gegenüber der Claude API:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Die eingebaute Websuche ist auf Bedrock{" "}
                <Ext href={SRC.bedrock}>nicht verfügbar</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                Regionale Endpunkte kosten{" "}
                <Ext href={SRC.pricing}>10 Prozent mehr</Ext> als globale.
              </Typo.ListItem>
              <Typo.ListItem>
                Opus 5.6 läuft auf Bedrock im Normalfall nur mit{" "}
                <Ext href={SRC.bedrock}>eingeschalteter Datenspeicherung</Ext>.
                Welche Modelle ohne auskommen, steht in unserem Beitrag zu{" "}
                <Link
                  href="/blog/claude-zero-data-retention"
                  className={linkClass}
                >
                  Claude Zero Data Retention
                </Link>
                .
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Drei Punkte, die in Ihrer Verantwortung bleiben</Typo.H3>
            <Typo.List>
              <Typo.ListItem>
                <strong>Protokolle auf der Festplatte:</strong> Claude Code
                speichert Sitzungen lokal{" "}
                <Ext href={SRC.dataUsage}>
                  im Klartext, standardmäßig 30 Tage
                </Ext>
                . Darin stehen auch die gelesenen Kundendaten. Achtung: Mit
                setting_sources=[] löscht Claude Code alte Protokolle{" "}
                <Ext href={SRC.monitoring}>
                  nur, wenn Sie cleanupPeriodDays selbst mitgeben
                </Ext>
                , wie im Beispiel über settings, oder die IT den Wert zentral
                vorgibt. Das Löschen läuft im Hintergrund, ein sehr kurzer Lauf
                kann vorher enden. Kontrollieren Sie den Ordner deshalb
                regelmäßig.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Fremde Inhalte:</strong> Eine E-Mail oder Datei kann
                Anweisungen enthalten, die den Agenten umlenken. Das heißt{" "}
                <Ext href={SRC.secure}>Prompt Injection</Ext>. Enge Rechte
                begrenzen den Schaden.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Zugangsdaten:</strong> Anthropic empfiehlt, Schlüssel
                für andere Systeme{" "}
                <Ext href={SRC.hosting}>außerhalb der Umgebung des Agenten</Ext>{" "}
                zu halten und über einen Proxy einzufügen.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Die EU-Region allein beantwortet noch nicht alle Fragen zum
              Datenschutz. Verträge und Zuständigkeiten ordnen wir auf der Seite{" "}
              <Link href="/managed-claude/datenschutz" className={linkClass}>
                Claude und Datenschutz
              </Link>{" "}
              ein.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="erweitern">Den Agenten ausbauen</Typo.H2>
            <Typo.Paragraph>
              Läuft der erste Agent stabil, helfen diese Bausteine weiter:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                <strong>MCP-Server:</strong> Über das offene Model Context
                Protocol binden Sie{" "}
                <Ext href={SRC.mcp}>
                  fertige Anbindungen an Datenbanken und Dienste
                </Ext>{" "}
                ein, statt jedes Werkzeug selbst zu schreiben. Sie tragen den
                Server in mcp_servers ein und geben seine Werkzeuge frei.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Sitzungen:</strong> query() startet jedes Mal neu. Für
                Rückfragen im selben Gespräch nehmen Sie in Python den{" "}
                <Ext href={SRC.sessions}>ClaudeSDKClient</Ext>. Frühere
                Sitzungen setzen Sie mit resume und der Sitzungs-ID fort.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Hooks:</strong> Eigene Funktionen laufen{" "}
                <Ext href={SRC.hooks}>vor oder nach einem Werkzeugaufruf</Ext>.
                Damit protokollieren Sie Zugriffe, blockieren einzelne Aktionen
                oder verlangen die Freigabe durch einen Menschen.
              </Typo.ListItem>
              <Typo.ListItem>
                <strong>Subagents:</strong> Der Hauptagent gibt Teilaufgaben an{" "}
                <Ext href={SRC.subagents}>
                  Helfer mit eigenem Kontext und eigenen Rechten
                </Ext>{" "}
                ab. Zurück kommt nur das Ergebnis.
              </Typo.ListItem>
            </Typo.List>
            <Typo.Paragraph>
              Schreibende Aktionen, etwa ein Angebot im ERP anlegen, würden wir
              erst in einem zweiten Schritt ergänzen und anfangs jede einzeln
              durch einen Menschen freigeben lassen.
            </Typo.Paragraph>
            <Typo.H3>Vom Skript zum Betrieb</Typo.H3>
            <Typo.Paragraph>
              Das SDK startet je Sitzung einen eigenen Prozess, der Dateien auf
              der Festplatte hält. Anthropic nennt als{" "}
              <Ext href={SRC.hosting}>
                Startwert je Agent 1 GiB Arbeitsspeicher, 5 GiB Festplatte und
                eine CPU
              </Ext>
              . Für den Betrieb empfiehlt die Dokumentation außerdem einen
              abgeschotteten Container und ausgehende Verbindungen nur über
              einen Proxy mit Freigabeliste. Testen Sie Updates vorher: Auch
              kleine Versionssprünge können Änderungen enthalten, die Ihren Code
              brechen.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div>
            <Typo.H2 id="kosten">Was kostet das Claude Agent SDK?</Typo.H2>
            <Typo.Paragraph>
              Abgerechnet werden die Tokens des Modells. Die{" "}
              <Ext href={SRC.pricing}>Listenpreise der Claude API</Ext> je
              Million Tokens, Stand Dezember 2026:
            </Typo.Paragraph>
            <DataTable>
              <DataTable.Head>
                <DataTable.Row>
                  <DataTable.HeaderCell>Modell</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Eingabe</DataTable.HeaderCell>
                  <DataTable.HeaderCell>Ausgabe</DataTable.HeaderCell>
                </DataTable.Row>
              </DataTable.Head>
              <DataTable.Body>
                <DataTable.Row>
                  <DataTable.Cell bold>
                    Claude Sonnet 5.6 und 5.5
                  </DataTable.Cell>
                  <DataTable.Cell>2 $</DataTable.Cell>
                  <DataTable.Cell>10 $</DataTable.Cell>
                </DataTable.Row>
                <DataTable.Row>
                  <DataTable.Cell bold>Claude Opus 5.6 und 5.5</DataTable.Cell>
                  <DataTable.Cell>4 $</DataTable.Cell>
                  <DataTable.Cell>20 $</DataTable.Cell>
                </DataTable.Row>
              </DataTable.Body>
            </DataTable>
            <Typo.Paragraph>
              Bedrock hat eigene Preislisten. Ein Agent ruft das Modell pro
              Aufgabe mehrmals auf, messen Sie den Verbrauch deshalb an echten
              Fällen. Das Feld total_cost_usd gibt eine Schätzung. Der Server
              fällt meist kaum ins Gewicht: Anthropic rechnet für einen kleinen
              Container mit <Ext href={SRC.hosting}>rund 0,05 $ pro Stunde</Ext>
              .
            </Typo.Paragraph>
            <Typo.H3>Agent SDK mit dem Claude-Abo nutzen</Typo.H3>
            <Typo.Paragraph>
              Hier kursieren veraltete Angaben. Anthropic hatte ein eigenes
              Guthaben für das Agent SDK angekündigt und den Plan am 15. Juni
              2026 pausiert. Heute gilt laut{" "}
              <Ext href={SRC.plan}>Anthropic</Ext>:
            </Typo.Paragraph>
            <Typo.List>
              <Typo.ListItem>
                Sind Sie mit Ihrem Claude-Abo angemeldet, zählt die Nutzung
                gegen die Limits des Abos.
              </Typo.ListItem>
              <Typo.ListItem>
                Seit Oktober 2026 enthalten Max, Ultra und Team ein monatliches
                API-Guthaben. Sie rufen es ab, indem Sie das Abo mit einer
                Console-Organisation verknüpfen, bei Team macht das ein Owner.
                Es gilt für das Agent SDK, wenn Sie einen API-Schlüssel der
                verknüpften Console-Organisation verwenden, aber{" "}
                <Ext href={SRC.credits}>nicht für Bedrock</Ext>.
              </Typo.ListItem>
              <Typo.ListItem>
                Wer ein Produkt oder einen Dienst baut, soll einen{" "}
                <Ext href={SRC.legal}>
                  API-Schlüssel oder einen unterstützten Cloud-Anbieter
                </Ext>{" "}
                nutzen. Das Abo-Login darf man Dritten nicht ohne Genehmigung
                anbieten.
              </Typo.ListItem>
            </Typo.List>
            <Typo.H3>Lizenz</Typo.H3>
            <Typo.Paragraph>
              Für die Nutzung gelten die{" "}
              <Ext href={SRC.overview}>Commercial Terms von Anthropic</Ext>,
              auch wenn Sie damit eigene Produkte für Kunden betreiben. Einzelne
              Bestandteile können eine andere Lizenz haben. Ihr Produkt darf
              nicht als Claude Code auftreten.
            </Typo.Paragraph>
          </div>

          <Separator />

          <div id="faq">
            <FaqContainer
              headline="Häufige Fragen zum Claude Agent SDK"
              faqs={[
                {
                  question: "Was ist das Claude Agent SDK?",
                  answer:
                    "Eine Bibliothek von Anthropic für Python und TypeScript. Sie stellt Werkzeuge, Arbeitsschleife und Kontextverwaltung von Claude Code in eigenen Programmen bereit. So entstehen Agenten, die Dateien lesen, Funktionen aufrufen und Aufgaben in mehreren Schritten erledigen.",
                },
                {
                  question:
                    "Was ist der Unterschied zwischen Claude Code und dem Claude Agent SDK?",
                  answer:
                    "Claude Code ist die fertige Anwendung für die interaktive Arbeit. Das Agent SDK ist dieselbe Technik als Bibliothek, die Sie in eigene Software einbauen und in einem eigenen Prozess betreiben.",
                },
                {
                  question: "Ist das Claude Agent SDK kostenlos?",
                  answer:
                    "Das Paket lässt sich frei installieren, die Nutzung des Modells kostet. Mit API-Schlüssel zahlen Sie nach Tokens. Mit angemeldetem Claude-Abo zählt der Verbrauch gegen die Limits des Abos.",
                },
                {
                  question:
                    "Kann ich mein Claude-Abo mit dem Agent SDK nutzen?",
                  answer:
                    "Ja, für die eigene Nutzung. Für Produkte und Dienste sieht Anthropic API-Schlüssel oder einen Cloud-Anbieter wie Amazon Bedrock vor. Das angekündigte eigene SDK-Guthaben ist seit Juni 2026 pausiert.",
                },
                {
                  question: "Gibt es das Claude Agent SDK für Java?",
                  answer:
                    "Nein, es gibt das SDK für Python und TypeScript. Aus anderen Sprachen wie Java starten Sie Claude Code als Unterprozess mit der Option -p und --output-format json. Dahinter läuft dieselbe Arbeitsschleife.",
                },
                {
                  question: "Gibt es noch ein Claude Code SDK?",
                  answer:
                    "Das Claude Code SDK heißt seit September 2025 Claude Agent SDK. In Python ersetzen Sie claude-code-sdk durch claude-agent-sdk und ClaudeCodeOptions durch ClaudeAgentOptions.",
                },
              ]}
            />
          </div>

          <Separator />

          <div>
            <Typo.H2 id="naechster-schritt">Nächster Schritt</Typo.H2>
            <Typo.Paragraph>
              Bluebatch bringt Claude über AWS Bedrock in der EU in bestehende
              Systeme und setzt{" "}
              <Link href="/managed-claude/use-cases" className={linkClass}>
                Claude Agenten für Unternehmen
              </Link>{" "}
              um. Bringen Sie einen Ablauf mit, der heute viel Handarbeit
              kostet. Wir klären mit Ihnen, ob sich dafür ein Agent lohnt und
              welche Rechte er braucht.{" "}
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
          <BlogLayout.NavigationItem idLink="was-ist-das">
            Was ist das Agent SDK?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="vergleich">
            SDK, API oder Managed Agents?
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="tutorial">
            Tutorial
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="eu-bedrock">
            Betrieb in der EU
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="erweitern">
            Agenten ausbauen
          </BlogLayout.NavigationItem>
          <BlogLayout.NavigationItem idLink="kosten">
            Kosten und Abo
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

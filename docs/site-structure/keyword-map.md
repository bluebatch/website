# Keyword-Map Managed Claude

Haupt- und Nebenkeywords je Seite für den Bereich Managed Claude. Die Regel
dahinter steht in den [Grundsätzen](grundsaetze.md) (ein Keyword, eine
Zielseite). Keywords der Branchen- und Blogseiten pflegt der Content-Agent
in `analytics/website-keywords-backlog.csv` und in seiner `publish-db.csv`
(beides im übergeordneten Repo `bluebatch_sales`).

## Seiten und Keywords (DataForSEO, 2026-10-02)

Recherche mit `tools/dataforseo/` (Markt Deutschland, Sprache Deutsch), 40
Seeds, Werte: Suchvolumen pro Monat / Keyword Difficulty (0 bis 100). Alle
relevanten Keywords liegen zusätzlich im Backlog
(`analytics/website-keywords-backlog.csv`, Cluster „Managed Claude“).
**Hauptkeyword** = Title, H1, GEO-Summary, URL-nah. **Nebenkeywords** =
H2, FAQ, Fließtext. Je Keyword genau **eine** Zielseite (Kannibalisierung).

| Seite | Hauptkeyword | Nebenkeywords |
| --- | --- | --- |
| `/` (Startseite, seit 2026-10-14 zugleich Managed-Claude-Hub) | claude ai deutschland 140/39, claude für unternehmen 140/0 | claude ai deutsch 3600/10, anthropic partner 30, claude von anthropic 590/0, claude ai unternehmen 70/4, claude enterprise 1300/0, claude enterprise plan 140/0, ki-lösungen für unternehmen 210/0 |
| `managed-claude/datenschutz` | claude datenschutz 480/0 | claude dsgvo 260/0, claude ai datenschutz 170/0, claude dsgvo-konform 170/0, ist claude dsgvo konform 90, claude dsgvo-konform nutzen 90/0 |
| `managed-claude/claude-app` | claude team 1900/0 | claude team plan 1300/0, claude desktop app 3600/14, claude cowork windows 390/0, claude team account 90/13, claude team vs enterprise 30 |
| `managed-claude/preise` | claude kosten 5400/0 | claude preise 3600/0, claude ai kosten 3600/17, claude enterprise pricing 480/0, claude kosten pro monat 320/0, claude enterprise kosten 140/0, claude token kosten 110/0, claude team kosten 50, claude cowork kosten 170/0 |
| `managed-claude/claude-api` | claude api key 3600/10 | anthropic api key 2900/20, claude api pricing 1600/11, claude api kosten 260/0, claude api preise 50, aws bedrock claude 140/16 |
| `managed-claude/zentrale-steuerung` | ki compliance 260/0 | ki-richtlinien für unternehmen 40/0, claude admin console 40, claude skills 8100/0 (nur Nebenkeyword, Absicht ist informativ) |
| `managed-claude/wie-es-funktioniert` | aws bedrock claude 140/16 | amazon bedrock claude 50, claude aws bedrock 50, bedrock claude 40 |
| `managed-claude/onboarding` | ki einführung 140/8 | einführung in die ki 90/6, claude cowork einrichten 40 |
| `managed-claude/claude-audit` | claude audit 10 (November 20, Stand 2026-12-24) | ki audit 110, claude sicherheit 50, ist claude sicher 110, mcp security 70. Kaum Suchvolumen, die Seite lebt von Blog, Ads und Direktansprache |
| `managed-claude/coaching` | ki schulung 2400/8 | ki schulung für mitarbeiter 390/0, ki kompetenz schulung 260/2, ki coaching 260/0, ki schulung pflicht 210/7, ki-schulung für unternehmen 170/9 |
| `managed-claude/coaching/paket-m` | ki workshop für unternehmen 50/0 | ki seminare für unternehmen 30 |
| `managed-claude/coaching/paket-l` | ki beratung für unternehmen 170/6 | ki-beauftragter schulung 70/2, ki strategie für unternehmen 40 |
| `managed-claude/integrationen/agenten` | managed agenten (nicht abgefragt) | „claude managed agents“ bleibt bei `/blog/claude-managed-agents-aws`, „claude agent“ bei `use-cases` |
| `managed-claude/integrationen/wissen` | ki wissensmanagement 70 | wissens-mcp, claude wissensdatenbank (keine Daten) |
| `managed-claude/integrationen/lokale-mcp-server` | lokaler mcp server (keine Daten) | „claude desktop mcp“ 110 bleibt bei `integrationen` |
| `managed-claude/integrationen/desktop-use` | desktop use (nicht abgefragt) | claude computer use 720, nur abgrenzen |
| `managed-claude/integrationen/browser-use` | browser use 1600 (November 2.400) | claude in chrome 3600 (November 9.900), claude chrome extension 4400, claude browser use 50 |
| `managed-claude/integrationen/open-design` | open design 2400 | claude design 40500, nur abgrenzen |
| `managed-claude/integrationen/agenten/use-cases` | managed agenten use cases (nicht abgefragt) | managed agenten beispiele |
| `managed-claude/integrationen/agenten/angebot` | managed agenten kaufen (nicht abgefragt) | managed agenten kosten, managed agenten preise |
| `managed-claude/integrationen/wissen/use-cases` | wissens-mcp use cases (nicht abgefragt) | wissens-mcp beispiele |
| `managed-claude/integrationen/wissen/angebot` | wissens-mcp kaufen (nicht abgefragt) | wissens-mcp kosten, wissens-mcp preise |
| `managed-claude/integrationen/lokale-mcp-server/use-cases` | lokale mcp-server use cases (nicht abgefragt) | lokale mcp-server beispiele |
| `managed-claude/integrationen/lokale-mcp-server/angebot` | lokale mcp-server kaufen (nicht abgefragt) | lokale mcp-server kosten, lokale mcp-server preise |
| `managed-claude/integrationen/desktop-use/use-cases` | desktop use use cases (nicht abgefragt) | desktop use beispiele |
| `managed-claude/integrationen/desktop-use/angebot` | desktop use kaufen (nicht abgefragt) | desktop use kosten, desktop use preise |
| `managed-claude/integrationen/browser-use/use-cases` | browser use use cases (nicht abgefragt) | browser use beispiele |
| `managed-claude/integrationen/browser-use/angebot` | browser use kaufen (nicht abgefragt) | browser use kosten, browser use preise |
| `managed-claude/integrationen/open-design/use-cases` | open design use cases (nicht abgefragt) | open design beispiele |
| `managed-claude/integrationen/open-design/angebot` | open design kaufen (nicht abgefragt) | open design kosten, open design preise |
| `managed-claude/integrationen` | claude mcp 1000/9 | claude mcp server 320/19, claude desktop mcp 140/15, claude cowork connectors 30 |
| `managed-claude/integrationen/microsoft` | claude outlook 210/2 | claude for outlook 140/3, claude microsoft 110/0, claude outlook integration 90/0, claude for microsoft 365 70/5, claude für excel 210/7 |
| `managed-claude/integrationen/datev` | datev ki 880/0 | ki buchhaltung datev 90/0, ki datev 70/0, datev mcp server 40 (Achtung: „datev ki werkstatt“ 3600/0 ist DATEVs eigenes Produkt, nur im Fließtext abgrenzen) |
| `managed-claude/plugins` | claude plugins verteilen (keine Daten, Stand 2026-11-19) | claude desktop plugins 20/3, claude plugin marketplace (keine Daten); Hauptkeyword „claude plugins“ gehört `/blog/claude-plugins` |
| `managed-claude/integrationen/plugin-entwicklung` | claude plugins entwickeln lassen (keine Daten, Stand 2026-11-19) | claude plugin entwicklung, claude plugin erstellen (keine Daten), custom mcp server 20/52; „mcp server erstellen“ bleibt bei mcp-server-erstellen |
| `managed-claude/integrationen/websearch` | claude web search 50 | claude websuche 10 (kaum Volumen, Seite bleibt Feature-Seite) |
| `managed-claude/use-cases` | claude agent 2900/0 | ki-agenten für unternehmen 90/0, claude ai agent 320/14, claude agent erstellen 140/0, ki-agent claude 110/0 |

## Gateway-Themen: Integration und Blogbeiträge

Stand 2026-12-30, Volumen im Jahresschnitt (Deutschland). Content-Beiträge
liegen unter `/blog/` und verlinken auf ihre Integration. Deren Beschreibung
verlinkt nur Beiträge, die es schon gibt. Neue Beiträge nach der
Veröffentlichung in `articles` der jeweiligen Seite eintragen.

| Integration | Vorhandener Content | Geplanter Content (Hauptkeyword) |
| --- | --- | --- |
| `integrationen/agenten` | claude-agenten-einrichten, claude-managed-agents-aws, ki-agenten-beispiele | claude agenten erstellen 170, claude scheduled tasks 170 |
| `integrationen/wissen` | aws-bedrock-knowledge-base, claude-projects | was ist rag 590 (rag ki 1000), claude memory 590 |
| `integrationen/lokale-mcp-server` | was-ist-mcp-server, claude-plugins | claude desktop mcp server 40, lokaler oder remote mcp server (keine Daten) |
| `integrationen/desktop-use` | claude-cowork-bedrock-dsgvo | computer use 320, ablage aufräumen mit claude (keine Daten) |
| `integrationen/browser-use` | noch keiner | claude in chrome 3600, browser agent 1000 (ki browser 590) |
| `integrationen/open-design` | ki-praesentation-erstellen | claude design 40500 |

## Lücken: neue Seiten mit Keyword-Potenzial

| Vorschlag | Typ | Keywords | Begründung |
| --- | --- | --- | --- |
| `managed-claude/chatgpt-alternative` | `LANDING` | chatgpt alternative 9900/0, alternative zu chatgpt 8100/0, europäische alternative zu chatgpt 390/0, deutsche alternative zu chatgpt 110/0, chatgpt alternative europa 140/0 | Größtes Volumen bei KD 0. Viele Suchen wollen „kostenlos“, daher auf Unternehmen/DSGVO zuspitzen. |
| `blog/claude-pro-team-enterprise` | `CONTENT` | claude pro 8100/10, claude max 3600/0, claude pro kosten 1300/0, claude team vs pro 30 | Abo-Vergleich, verlinkt auf preise und claude-app. |

## Bereits besetzt (nicht doppelt targeten)

- „claude api“ → `/blog/claude-api`, deshalb zielt claude-api auf „claude api key“.
- „ki für unternehmen“ → `/blog/ki-fuer-unternehmen`, deshalb zielt die Startseite auf „claude für unternehmen“.
- „dsgvo konforme ki“ → `/blog/dsgvo-konforme-ki-tools`; die neue Datenschutz-Seite nimmt nur Claude-Varianten.
- „claude managed agents“ 1000/11 → `/blog/claude-managed-agents-aws` (Stand 2026-12-03). Nebenkeywords: anthropic managed agents 110, claude self hosted 90/6, claude on premise 50, on premise ki 50/0, aws ai factories 40. „claude agent(s)“ bleibt bei `managed-claude/use-cases`, „aws claude“/„aws bedrock claude“ bei `wie-es-funktioniert`.
- „claude projects“ → `/blog/claude-projects` (keine Daten, Stand 2026-12-11, DataForSEO nicht verfügbar). Nebenkeywords: claude projekte, claude projektkoordinator, claude project coordinator.
- „claude code agent teams“ (480, Stand 2026-12-21) → `/blog/claude-code-agent-teams`. Nebenkeywords: claude agent teams 590, claude code teams 390, agent teams claude code 70/15, claude code multi agent 110/32, claude code orchestrator 70/18, claude code swarm 50. „claude code subagents“ 320/5 bleibt für den geplanten Subagents-Beitrag.
- „claude agent sdk“ (1000/4, Stand 2026-12-25) → `/blog/claude-agent-sdk`. Nebenkeywords: agent sdk 390/75, claude sdk 320/10, claude code sdk 260/20, anthropic agent sdk 140/25. „claude agenten erstellen“ bleibt für die geplante Pillar-Seite.
- „claude agenten einrichten“ (keine Daten, Stand 2026-12-28) → `/blog/claude-agenten-einrichten`. Nebenkeywords: claude agenten 210 (November 480), ki agenten claude 170, claude cowork einrichten 50, claude cowork beispiele 40, claude agent kosten 30. „claude agenten erstellen“ bleibt für die geplante Pillar-Seite, „claude agent“ bei `managed-claude/use-cases`.
- „claude opus 5.6“ (260 im Schnitt, 2.400 im November, Stand 2026-12-22) → `/blog/claude-opus-5-6`. Nebenkeywords: opus 5.6 1600 (November 18.100), claude opus kosten 170, claude opus preis 90, claude eu 70.
- „claude zero data retention“ (50 im Schnitt, 90 im November, Stand 2026-12-23) → `/blog/claude-zero-data-retention`. Nebenkeywords: zero data retention 320 (November 720), anthropic zero data retention 30, claude data retention 20, anthropic data retention 10. „claude datenschutz“ und „claude dsgvo“ bleiben bei `managed-claude/datenschutz`.
- „claude fable 5.2“ (720 im Schnitt, 8.100 im November, Stand 2026-12-24) → `/blog/claude-fable-5-2`. Nebenkeywords: fable 5.2 3600 (November 40.500), claude fable 5400, claude fable kosten 50, claude fable preis 30, claude fable eu 10.
- „skills.sh malware“ (keine Daten, neues Ereignis, Stand 2026-12-24) → `/blog/skills-sh-malware`. Nebenkeywords: claude code security 720 (November 110), claude skills security 10, claude code sicherheit 30. „skills.sh“ (1900) bleibt Nebenkeyword von `/blog/claude-skills`.
- „claude in copilot“ (140 im Schnitt, 390 im November, Stand 2026-12-26) → `/blog/claude-in-copilot`. Nebenkeywords: claude copilot 390, copilot claude 320, copilot datenschutz 210, eu data boundary 110, copilot dsgvo 70. „copilot vs claude“ bleibt bei `/blog/claude-cowork-vs-copilot-chatgpt`.
- „claude desktop geräteprüfung“ (keine Daten, neues Ereignis, Stand 2026-12-29) → `/blog/claude-desktop-geraetepruefung`. Nebenkeywords: claude desktop bedrock 30, claude desktop datenschutz 10, claude desktop spyware 10. „claude desktop app“ bleibt bei `managed-claude/claude-app`, „claude datenschutz“ bei `managed-claude/datenschutz`.
- „claude avv“ (170 im Schnitt, 480 im November, Stand 2026-12-30) → `/blog/claude-avv`. Nebenkeywords: anthropic dpa 170, claude dpa 110, anthropic avv 90 (November 210), claude auftragsverarbeitungsvertrag 20, claude av vertrag 10. „claude datenschutz“ und „claude dsgvo“ bleiben bei `managed-claude/datenschutz`.
- „ki schulungspflicht“ (2400/15, November 2.900, Stand 2026-12-30) → `/blog/ki-schulungspflicht`. Nebenkeywords: art 4 ki vo 480/41, artikel 4 ki verordnung 110/56, ai act schulungspflicht 90, ki kompetenz pflicht 90. „ki schulung“ und „ki schulung pflicht“ bleiben bei `managed-claude/coaching`.
- „ki präsentation erstellen“ (3600/14, November 2.400, Stand 2027-01-01) → `/blog/ki-praesentation-erstellen`. Nebenkeywords: präsentation erstellen ki 5400/14, claude powerpoint 1000/0, ki powerpoint erstellen 1300/7, präsentation mit ki erstellen 1300/14, claude präsentation erstellen 170/0. „claude design“ bleibt für den geplanten eigenen Beitrag.
- „claude vs chatgpt“ → `/blog/claude-cowork-vs-copilot-chatgpt`.
- „amazon bedrock“ → `/blog/amazon-bedrock`, deshalb nur „aws bedrock claude“ auf wie-es-funktioniert.
- „mcp server erstellen“ → `integrationen/mcp-server-erstellen`.
- „claude plugins“ (1900/6, Stand 2026-11-19) → `/blog/claude-plugins`, deshalb zielen `plugins` und `plugin-entwicklung` auf Varianten.
- „claude updates“ / „claude update“ (720/9, Stand 2026-11-22) → `/blog/claude-updates`; Nebenkeywords dort: claude dashboards 1000/4, claude artefakte 480/1, claude advisor 110/2. Die Seite wird bei neuen Anthropic-Releases fortgeschrieben, keine Monats-Slugs anlegen.
- „claude skills“ / „claude skill“ (9900/5, Stand 2026-11-25) → `/blog/claude-skills`; Nebenkeywords dort: claude code skills 2900/10, agent skills 1900/7, skills.sh 1900/3, claude skill creator 320/5, skill.md 260/2, claude skill erstellen 90/3. Auf `zentrale-steuerung` bleibt „claude skills“ Nebenkeyword, der Blog verlinkt dorthin.

## Offen

- **Doppelt vergeben: „aws bedrock claude“** steht als Hauptkeyword bei
  `managed-claude/wie-es-funktioniert` und als Nebenkeyword bei
  `managed-claude/claude-api`. Laut „Bereits besetzt“ gehört es zu
  wie-es-funktioniert, also bei claude-api streichen.
- **`managed-claude/governance-compliance/` und Unterseiten** (Webinar,
  Studie, Schulung) haben noch keine Keyword-Recherche. Bei der Schulung
  die Abgrenzung zu `managed-claude/coaching` („ki schulung“) beachten.

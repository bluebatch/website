// Eine Quelle für das Angebot „Claude Audit“: Preis, Prüfpunkte, Ablauf und
// Antworten. Genutzt von /managed-claude/claude-audit und den Ads-Seiten
// /claude-code-audit und /claude-audit-kanzlei. Preis oder Umfang nur hier ändern.

export const CLAUDE_AUDIT_PRICE = "1.000 €";
export const CLAUDE_AUDIT_PRICE_NOTE = "Festpreis, zzgl. USt.";

export const CLAUDE_AUDIT_AREAS = [
  {
    title: "Skills und Plugins",
    text: "Was ist installiert, woher stammt es und welche Befehle führt es aus? Wir gleichen die Quellen mit bekannten Schadkampagnen ab.",
  },
  {
    title: "MCP-Server und Connectors",
    text: "Welche Systeme erreicht Claude, mit welchen Zugangsdaten und mit welchen Rechten? Lesen ist etwas anderes als Schreiben.",
  },
  {
    title: "Rechte und Einstellungen",
    text: "Was darf Claude ohne Rückfrage ausführen, lesen und senden? Welche Vorgaben gelten zentral, welche kann jeder selbst ändern?",
  },
  {
    title: "Konten und Daten",
    text: "Welche Konten und Tarife sind im Einsatz, auch private? Wie stehen Training, Aufbewahrung und Verträge?",
  },
];

export const CLAUDE_AUDIT_RESULTS = [
  "Prüfung von Skills, Plugins, MCP-Servern und Connectors",
  "Prüfung von Rechten, Einstellungen, Konten und Datenwegen",
  "Schriftlicher Bericht, Befunde nach Dringlichkeit sortiert",
  "Maßnahmenliste und Abschlussgespräch",
];

export const CLAUDE_AUDIT_STEPS = [
  {
    title: "Vorgespräch",
    text: "Wir klären, wer Claude wie nutzt, und legen den Umfang schriftlich fest. Erst danach bestellen Sie.",
  },
  {
    title: "Prüfung",
    text: "Wir gehen die vier Bereiche mit Ihnen durch, per Bildschirmfreigabe. Passwörter brauchen wir nicht.",
  },
  {
    title: "Bericht",
    text: "Sie bekommen alle Befunde schriftlich: was sofort weg muss, was Sie ändern sollten und was in Ordnung ist.",
  },
  {
    title: "Abschlussgespräch",
    text: "Wir erklären die Befunde und die nächsten Schritte. Umsetzen können Sie selbst oder mit uns.",
  },
];

export const CLAUDE_AUDIT_FAQ = {
  kosten: {
    question: "Was kostet das Claude Audit?",
    answer:
      "Das Claude Audit kostet 1.000 € Festpreis zzgl. USt. Enthalten sind Prüfung, schriftlicher Bericht, Maßnahmenliste und Abschlussgespräch. Bezahlt wird per Rechnung nach der Bestellung.",
  },
  umfang: {
    question: "Wie viele Arbeitsplätze sind enthalten?",
    answer:
      "Das legen wir im Vorgespräch gemeinsam fest, passend zu Ihrer Größe. In größeren Teams prüfen wir die zentralen Einstellungen und eine Auswahl von Arbeitsplätzen. Den Umfang bekommen Sie vor der Bestellung schriftlich.",
  },
  zugriff: {
    question: "Brauchen Sie Zugriff auf unsere Systeme?",
    answer:
      "Nein. Wir prüfen gemeinsam per Bildschirmfreigabe. Sie bedienen Ihren Rechner selbst, wir sagen, was wir sehen müssen. Im Audit ändern wir nichts.",
  },
  grenzen: {
    question: "Was ist das Audit nicht?",
    answer:
      "Es ist kein Penetrationstest, keine forensische Untersuchung, keine Zertifizierung und keine Rechtsberatung. Wir prüfen, wie Claude bei Ihnen eingerichtet ist und was daran riskant ist.",
  },
  notfall: {
    question: "Was tun, wenn schon ein schädlicher Skill gelaufen ist?",
    answer:
      "Dann warten Sie nicht auf ein Audit. Trennen Sie den Rechner vom Netz, melden Sie von einem sauberen Gerät alle Sitzungen ab, ändern Sie Passwörter und tauschen Sie API-Schlüssel. Informieren Sie Ihre IT oder einen Dienstleister für Sicherheitsvorfälle.",
  },
};

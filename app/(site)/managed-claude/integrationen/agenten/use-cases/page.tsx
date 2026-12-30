import { featureMetadata } from "../../feature-page";
import UseCasesPage from "../../use-cases-page";

export const metadata = featureMetadata(
  "agenten/use-cases",
  "Managed Agenten: Use Cases mit Beispielaufträgen",
  "Sechs Aufgaben für Managed Agenten mit Claude: Posteingang, Recherche, offene Punkte und mehr. Mit Beispielaufträgen und Fällen, in denen ein anderer Weg passt.",
);

export default function Page() {
  return (
    <UseCasesPage
      slug="agenten"
      name="Agenten"
      h1="Was Managed Agenten für Sie erledigen können"
      summary="Managed Agenten eignen sich für Aufgaben, die regelmäßig anfallen und bei denen am Ende ein Mensch prüft. Typisch sind ein vorbereiteter Posteingang, eine wöchentliche Recherche oder eine Liste offener Vorgänge. Hier finden Sie sechs Use Cases aus Büro und Kanzlei, jeweils mit einem Beispielauftrag an Claude."
      casesHeadline="Sechs Aufgaben, die von selbst laufen"
      cases={[
        {
          title: "Posteingang vorbereiten",
          text: "Der Agent liest morgens die neuen Mails, sortiert nach Dringlichkeit und legt Antwortentwürfe in Outlook an. Senden bleibt bei Ihnen.",
          prompt: "Lies jeden Werktag um 7 Uhr meine neuen Mails. Sortiere nach Dringlichkeit und lege für Terminanfragen einen Antwortentwurf an.",
        },
        {
          title: "Urteile und Neuigkeiten verfolgen",
          text: "Einmal pro Woche sucht der Agent im Web nach Neuem zu Ihrem Fachgebiet und fasst es mit Quellen zusammen.",
          prompt: "Suche jeden Montag neue Urteile zum Mietrecht der letzten sieben Tage. Nenne Gericht, Aktenzeichen und Quelle.",
        },
        {
          title: "Offene Punkte einsammeln",
          text: "Aus einem angebundenen System holt der Agent, was überfällig ist, und schreibt eine kurze Liste.",
          prompt: "Erstelle freitags um 14 Uhr eine Liste aller überfälligen Aufgaben, sortiert nach zuständiger Person.",
        },
        {
          title: "Standardanfragen beantworten",
          text: "Wiederkehrende Fragen bekommen einen Entwurf nach Ihren Vorgaben. Sie lesen gegen und senden.",
          prompt: "Bereite Antworten auf Anfragen zu Öffnungszeiten und Unterlagen vor. Alles andere lässt du liegen.",
        },
        {
          title: "Ausschreibungen finden",
          text: "Der Agent prüft regelmäßig, ob neue Ausschreibungen zu Ihrem Angebot passen, und begründet seine Auswahl.",
          prompt: "Suche werktags nach neuen Ausschreibungen für Bürotechnik in Bayern und erkläre kurz, warum sie passen.",
        },
        {
          title: "Wochenüberblick schreiben",
          text: "Aus Mails und angebundenen Systemen entsteht eine Übersicht, mit der die Besprechung schneller beginnt.",
          prompt: "Fasse freitags zusammen, was diese Woche zu Projekt Nord passiert ist und was nächste Woche ansteht.",
        },
      ]}
      limits={[
        { title: "Sofort auf ein Ereignis reagieren", text: "Agenten starten nach Zeitplan oder von Hand. Soll eine neue Mail den Ablauf auslösen, setzen wir das mit n8n um." },
        { title: "Ohne Prüfung versenden", text: "Agenten legen Entwürfe an. Was das Haus verlässt, gibt ein Mensch frei." },
        { title: "Eine einmalige Frage", text: "Dafür reicht der Chat. Ein Agent lohnt sich, wenn die Aufgabe wiederkommt." },
      ]}
      faqs={[
        { question: "Womit fangen wir am besten an?", answer: "Mit einer Aufgabe, die jede Woche gleich abläuft und deren Ergebnis Sie schnell prüfen können. Der vorbereitete Posteingang ist ein guter Anfang, weil nichts ohne Sie verschickt wird." },
        { question: "Wie genau muss der Auftrag sein?", answer: "So genau wie eine Einweisung für eine neue Kollegin. Schreiben Sie dazu, was nicht passieren soll und wann die Aufgabe fertig ist. Nach dem ersten Lauf passen Sie den Text an." },
        { question: "Woran sehen wir, ob es sich lohnt?", answer: "Jeder Lauf steht mit Dauer und Kosten im Portal. Vergleichen Sie das mit der Zeit, die die Aufgabe vorher gebraucht hat." },
      ]}
      ctaHeadline="Welche Aufgabe kommt bei Ihnen jede Woche wieder?"
      ctaText="Beschreiben Sie sie uns. In 30 Minuten sagen wir Ihnen, ob ein Agent dafür taugt."
    />
  );
}

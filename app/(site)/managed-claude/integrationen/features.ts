import { Bot, Brain, Globe, MonitorCog, Palette, Server, type LucideIcon } from "lucide-react";

// Die sechs Integrationen des AI Gateways: eine Quelle für die Seite
// Integrationen, die Startseite und die Querverweise. Je Integration drei Seiten:
// Beschreibung (/slug), Use Cases (/slug/use-cases), Angebot (/slug/angebot).

export interface GatewayFeature {
  slug: string;
  title: string;
  text: string;
  linkLabel: string;
  icon: LucideIcon;
}

export const gatewayFeatures: GatewayFeature[] = [
  {
    slug: "agenten",
    title: "Agenten",
    text: "Claude erledigt Aufgaben nach Zeitplan, ohne dass jemand die App offen hat. Mit eigenem Limit und Verlauf je Agent.",
    linkLabel: "Zu den Agenten",
    icon: Bot,
  },
  {
    slug: "wissen",
    title: "Wissens-MCP",
    text: "Ein gemeinsames Gedächtnis für Claude: Mandanten, Projekte und Abläufe, mit Quelle und Rechten je Bereich.",
    linkLabel: "Zum Wissens-MCP",
    icon: Brain,
  },
  {
    slug: "lokale-mcp-server",
    title: "Lokale MCP-Server",
    text: "Claude erreicht Laufwerke und Fachsoftware auf dem Rechner. Ihre Software bleibt, wie sie ist.",
    linkLabel: "Zu lokalen MCP-Servern",
    icon: Server,
  },
  {
    slug: "desktop-use",
    title: "Desktop Use",
    text: "Claude nimmt Ihrem Team Handarbeit am Rechner ab, von der sortierten Ablage bis zur fertigen Liste.",
    linkLabel: "Zu Desktop Use",
    icon: MonitorCog,
  },
  {
    slug: "browser-use",
    title: "Browser Use",
    text: "Claude arbeitet in Ihren Webanwendungen mit, auch wenn die Software keine Schnittstelle hat.",
    linkLabel: "Zu Browser Use",
    icon: Globe,
  },
  {
    slug: "open-design",
    title: "Open Design",
    text: "Schneller zu Entwürfen, Präsentationen und Dashboards, die nach Ihrem Unternehmen aussehen.",
    linkLabel: "Zu Open Design",
    icon: Palette,
  },
];

export const featureHref = (slug: string, page?: "use-cases" | "angebot") =>
  `/managed-claude/integrationen/${slug}${page ? `/${page}` : ""}`;

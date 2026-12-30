import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";
import { collectRewriteRules } from "./lib/get-rewrites";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: true,

  async rewrites() {
    const { rewrites } = collectRewriteRules();

    return [
      ...rewrites,
      {
        source: "/ingest/static/:path*",
        destination: "https://eu-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://eu.i.posthog.com/:path*",
      },
      {
        source: "/ingest/decide",
        destination: "https://eu.i.posthog.com/decide",
      },
    ];
  },

  async redirects() {
    const { redirects } = collectRewriteRules();
    return [
      ...redirects,
      // Die sechs Gateway-Themen liegen seit 2026-12-30 unter
      // integrationen/, die Übersicht ai-gateway/ ist dort aufgegangen.
      {
        source: "/managed-claude/ai-gateway",
        destination: "/managed-claude/integrationen",
        permanent: true,
      },
      {
        source:
          "/managed-claude/ai-gateway/:slug(agenten|wissen|lokale-mcp-server|desktop-use|browser-use|open-design)",
        destination: "/managed-claude/integrationen/:slug",
        permanent: true,
      },
      // Repositionierung Claude Managed Service (2026-10): services/ ist
      // jetzt managed-claude/. n8n-Services hängen unter dem n8n-Hub in
      // weitere-tools/. Explizite Slugs statt Catch-all, weil public/services/
      // weiterhin Bild-Assets ausliefert.
      {
        source: "/services",
        destination: "/",
        permanent: true,
      },
      {
        source:
          "/services/:slug(n8n-hosting|workflow-wartung|schulungen|custom-nodes|performance-scaling|zertifizierung)",
        destination: "/managed-claude/weitere-tools/n8n/:slug",
        permanent: true,
      },
      {
        source:
          "/services/:slug(ki-agent-kaufen|ki-agent-kostenlos|ki-chatbot-fuer-unternehmen)",
        destination: "/managed-claude/use-cases/:slug",
        permanent: true,
      },
      {
        source: "/services/mcp-server-erstellen",
        destination: "/managed-claude/integrationen/mcp-server-erstellen",
        permanent: true,
      },
      {
        source: "/services/was-kostet-ki",
        destination: "/managed-claude/was-kostet-ki",
        permanent: true,
      },
      {
        source: "/services/tools",
        destination: "/managed-claude/weitere-tools",
        permanent: true,
      },
      {
        source:
          "/services/tools/:slug(n8n|make|zapier|power-automate|activepieces|pipedream|tray-io|uipath|workato|freshworks|navision|easybill|microtech-bueroplus)",
        destination: "/managed-claude/weitere-tools/:slug",
        permanent: true,
      },
      {
        source: "/services/tools/ebootis/:path*",
        destination: "/managed-claude/weitere-tools/ebootis/:path*",
        permanent: true,
      },
      // Legacy tool URLs → direkt aufs finale Ziel (kein 2-Hop über services/)
      {
        source: "/tools/automation-tools/:slug*",
        destination: "/managed-claude/weitere-tools/:slug*",
        permanent: true,
      },
      {
        source: "/tools/grosshandel/:slug*",
        destination: "/managed-claude/weitere-tools/:slug*",
        permanent: true,
      },
      {
        source: "/tools/:path*",
        destination: "/managed-claude/weitere-tools/:path*",
        permanent: true,
      },
      // ROI-Rechner gehört zum Großhandel
      {
        source: "/roi-rechner/:path*",
        destination: "/branchen/grosshandel/roi-rechner/:path*",
        permanent: true,
      },
      // PDL-Rückbau: Branche eingestellt
      {
        source: "/branchen/personaldienstleister/:path*",
        destination: "/branchen",
        permanent: true,
      },
      // Großhandel-Detailseiten hängen jetzt unter ki-agenten/chatbots/workflows
      {
        source: "/branchen/grosshandel/:slug(angebots-bot|invoice-bot)",
        destination: "/branchen/grosshandel/ki-agenten/:slug",
        permanent: true,
      },
      {
        source: "/branchen/grosshandel/ki-chatbot-grosshandel",
        destination: "/branchen/grosshandel/chatbots/ki-chatbot-grosshandel",
        permanent: true,
      },
      {
        source:
          "/branchen/grosshandel/:slug(auftragserfassung|bestellabwicklung|lagerverwaltung|3-wege-rechnungspruefung|zertifikatspruefung-lieferanten|ai-automation-with-easybill)",
        destination: "/branchen/grosshandel/workflows/:slug",
        permanent: true,
      },
      // Use-Cases wurde zu Branchen umbenannt. Detail-Slugs, die unter
      // /branchen nochmal umgezogen sind, VOR dem Catch-all direkt aufs
      // finale Ziel leiten — sonst laufen indexierte Alt-URLs über 2 Hops.
      {
        source:
          "/use-cases/steuerberater/:slug(mail-agent|mandantenkommunikation|jahresabschluss-ki)",
        destination: "/branchen/steuerberater/ki-agenten/:slug",
        permanent: true,
      },
      {
        source:
          "/use-cases/steuerberater/:slug(belegpruefung|dokumentenverarbeitung|datev-jira-task-orchestration|e-rechnung-verarbeitung|mandanten-onboarding)",
        destination: "/branchen/steuerberater/workflows/:slug",
        permanent: true,
      },
      {
        source: "/use-cases/grosshandel/:slug(angebots-bot|invoice-bot)",
        destination: "/branchen/grosshandel/ki-agenten/:slug",
        permanent: true,
      },
      {
        source: "/use-cases/grosshandel/ki-chatbot-grosshandel",
        destination: "/branchen/grosshandel/chatbots/ki-chatbot-grosshandel",
        permanent: true,
      },
      {
        source:
          "/use-cases/grosshandel/:slug(auftragserfassung|bestellabwicklung|lagerverwaltung|3-wege-rechnungspruefung|zertifikatspruefung-lieferanten|ai-automation-with-easybill)",
        destination: "/branchen/grosshandel/workflows/:slug",
        permanent: true,
      },
      {
        source: "/use-cases/:path*",
        destination: "/branchen/:path*",
        permanent: true,
      },
      {
        source: "/use-cases",
        destination: "/branchen",
        permanent: true,
      },
      // Steuerberater-Detailseiten hängen jetzt unter ki-agenten/ bzw. workflows/
      {
        source:
          "/branchen/steuerberater/:slug(mail-agent|mandantenkommunikation|jahresabschluss-ki)",
        destination: "/branchen/steuerberater/ki-agenten/:slug",
        permanent: true,
      },
      {
        source:
          "/branchen/steuerberater/:slug(belegpruefung|dokumentenverarbeitung|datev-jira-task-orchestration|e-rechnung-verarbeitung|mandanten-onboarding)",
        destination: "/branchen/steuerberater/workflows/:slug",
        permanent: true,
      },
      // Legacy short URL → DATEV use-case page
      {
        source: "/n8n-datev",
        destination: "/branchen/steuerberater/workflows/datev-jira-task-orchestration",
        permanent: true,
      },
      // Eingestellte Funnel-Landingpages (Oktober 2026): alte Anzeigen- und
      // Blog-Links laufen auf das nächstliegende Angebot statt ins 404.
      {
        source: "/:slug(ai-maschinenbau-schulung-nuernberg|ai-workflow)",
        destination: "/claude-cowork-schulung",
        permanent: true,
      },
      {
        source: "/ai-onboarding",
        destination: "/managed-claude/onboarding",
        permanent: true,
      },
      {
        source: "/chat",
        destination: "/",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://*.googletagmanager.com https://*.google-analytics.com https://js-eu1.hsforms.net https://static.hsappstatic.net https://*.hubspot.com https://*.hs-scripts.com https://*.hs-analytics.net https://*.hs-banner.com https://*.hsadspixel.net https://*.hubspotusercontent-eu1.net https://*.posthog.com https://connect.facebook.net",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://static.hsappstatic.net",
              "font-src 'self' data: https://fonts.gstatic.com https://static.hsappstatic.net",
              "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://*.hsforms.com https://*.hubspot.com https://*.hs-analytics.net https://*.hs-banner.com https://*.hsadspixel.net https://*.hubspotusercontent-eu1.net https://track.hubspot.com https://www.facebook.com https://*.facebook.com",
              "media-src 'self' blob:",
              "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://www.loom.com https://loom.com https://js-eu1.hsforms.net https://*.hsforms.com https://meetings.hubspot.com https://*.hubspot.com https://www.facebook.com https://*.facebook.com",
              "connect-src 'self' https://*.google-analytics.com https://*.googletagmanager.com https://*.analytics.google.com https://analytics.google.com https://*.hsforms.com https://forms.hubspot.com https://*.hubspot.com https://*.hs-scripts.com https://*.hs-analytics.net https://*.hs-banner.com https://*.hsadspixel.net https://*.hubspotusercontent-eu1.net https://track.hubspot.com https://static.hsappstatic.net https://*.posthog.com https://connect.facebook.net https://www.facebook.com https://*.facebook.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self' https://*.hsforms.com https://forms.hubspot.com https://www.facebook.com https://*.facebook.com",
              "frame-ancestors 'self' https://eu.posthog.com https://*.posthog.com",
              "upgrade-insecure-requests",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default withBotId(nextConfig);

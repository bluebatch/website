import { SimpleGrid } from "@/components/layout";
import { OfferCard } from "@/components/cards";
import { featureHref, gatewayFeatures } from "./features";

/** Kacheln aller Gateway-Funktionen; `exclude` lässt die eigene Seite weg. */
export default function FeatureGrid({ exclude }: { exclude?: string }) {
  return (
    <SimpleGrid cols={3} className="gap-6">
      {gatewayFeatures
        .filter((feature) => feature.slug !== exclude)
        .map(({ slug, title, text, linkLabel, icon: Icon }) => (
          <OfferCard
            key={slug}
            href={featureHref(slug)}
            title={
              <span className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700 ring-1 ring-primary-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                {title}
              </span>
            }
            description={text}
            linkLabel={linkLabel}
          />
        ))}
    </SimpleGrid>
  );
}

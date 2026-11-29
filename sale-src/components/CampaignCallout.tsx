import { saleConfig } from "@/config/saleConfig";
import { siteConfig } from "@/config/site";
import { buildAmazonUrl } from "@/lib/amazon";
import { getSiteMode } from "@/lib/site";
import { Icon } from "@/components/Icon";

/** 閲覧の区切りに置く、開催期間と公式セール会場への入口。 */
export function CampaignCallout() {
  if (getSiteMode() !== "sale") return null;
  const href = buildAmazonUrl(saleConfig.heroBanner.link);
  if (!href) return null;
  const newTab = siteConfig.amazonOpensInNewTab;
  return (
    <section aria-labelledby="campaign-callout-title" className="mx-auto max-w-5xl px-4 py-6">
      <div className="rounded-[var(--radius-card)] border border-line bg-accent-soft p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="text-[14px] font-bold text-accent">{saleConfig.deadlineLabel}</p>
          <h2 id="campaign-callout-title" className="mt-2 text-[19px] font-bold leading-relaxed text-ink">{saleConfig.campaignHeading}</h2>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{saleConfig.campaignNote}</p>
        </div>
        <a href={href} target={newTab ? "_blank" : undefined} rel="sponsored nofollow noopener"
          data-track="amazon_click"
          data-track-params={JSON.stringify({ link_type: "campaign_callout", section: "campaign_callout", page_position: "campaign_callout:cta" })}
          className="mt-4 inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full bg-cta px-5 py-3 text-center text-[14px] font-bold text-cta-ink transition hover:bg-cta-strong sm:mt-0 sm:shrink-0">
          {saleConfig.amazonCTA}<Icon name="external" className="h-4 w-4 shrink-0" />
          {newTab ? <span className="sr-only">（新しいタブで開きます）</span> : null}
        </a>
      </div>
    </section>
  );
}

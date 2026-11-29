import { blackFridayLayout as copy } from "@/config/blackFriday";
import { siteConfig } from "@/config/site";
import { saleConfig } from "@/config/saleConfig";
import { ProductImage } from "@/components/ProductImage";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { getCategoryOutbound, getCategoryProducts } from "@/lib/products";
import type { Category } from "@/types";

/** ジャンル会場と買い物の例を並べる。カード全体はリンクにしない。 */
export function BlackFridayDirectory({ categories }: { categories: Category[] }) {
  const ordered = copy.categoryOrder.flatMap(id => categories.filter(c => c.id === id));
  const linkProps = { target: siteConfig.amazonOpensInNewTab ? "_blank" : undefined, rel: "sponsored nofollow noopener" };
  return (
    <section id="categories" aria-labelledby="bf-directory-title" className="scroll-mt-28 mx-auto max-w-7xl px-4 py-8 sm:py-10">
      <SectionHeading id="bf-directory-title" title={copy.heading} lead={copy.lead} kicker={saleConfig.deadlineLabel} />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {ordered.map(category => {
          const outbound = getCategoryOutbound(category);
          if (!outbound) return null;
          const products = getCategoryProducts(category.id).slice(0, 2);
          const params = { category: category.id, section: "bf_directory", link_type: "category_sale_page", page_position: `bf_directory:${category.id}` };
          return (
            <article key={category.id} className="flex min-w-0 flex-col rounded-[var(--radius-card)] bg-cta p-2.5 text-cta-ink sm:p-3">
              <h3 className="text-[16px] font-bold leading-snug sm:text-[18px]">
                <a href={outbound.url} {...linkProps} data-track="amazon_click" data-track-params={JSON.stringify(params)} className="flex min-h-12 items-center justify-between gap-1">
                  {category.name}<Icon name="external" className="h-4 w-4 shrink-0" />
                </a>
              </h3>
              <div className="my-2 grid grid-cols-2 gap-2">
                {products.map(product => (
                  <a key={product.id} href={product.outboundUrl || outbound.url} {...linkProps}
                    aria-label={`${product.name}：Amazonブラックフライデーで確認`}
                    data-track="amazon_click" data-track-params={JSON.stringify({ ...params, product_id: product.id, product_name: product.name, link_type: "directory_product" })}
                    className="aspect-square min-w-0 overflow-hidden rounded-lg bg-card">
                    <ProductImage src={product.image} alt={product.imageAlt || product.name} icon={product.categoryIcon} size="fill" fit={product.imageFit} />
                  </a>
                ))}
              </div>
              <a href={outbound.url} {...linkProps} data-track="amazon_click" data-track-params={JSON.stringify(params)}
                className="mt-auto flex min-h-11 items-center justify-center gap-1 rounded-full bg-card px-2 py-2 text-center text-[12px] font-bold text-ink sm:text-[13px]">
                {copy.categoryCta}<Icon name="external" className="h-3.5 w-3.5 shrink-0" />
              </a>
            </article>
          );
        })}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">{copy.imageNote}</p>
    </section>
  );
}

import { getPartners } from "@/lib/programs";

const SHOPIFY_AFFILIATE_URL = "https://shopify.pxf.io/dyQOGj";

export function FounderStack() {
  const { disclosure, shopifyDisclosure, partners } = getPartners();
  const shopify = partners.find((partner) => partner.id === "shopify");
  const otherPartners = partners.filter((partner) => partner.id !== "shopify");

  return (
    <aside className="founder-stack" aria-labelledby="founder-stack-title">
      <div className="section-kicker">Founder Launch Stack</div>
      <h2 id="founder-stack-title">A storefront while you apply</h2>
      <p className="muted">
        Grants, pitch competitions, and startup credits take time. A simple ecommerce store can
        validate revenue in the meantime. These tools are not ranked funding programs.
      </p>

      {shopify ? (
        <article className="launch-card">
          <p className="section-kicker">Partner</p>
          <h3>{shopify.name}</h3>
          <p>{shopify.blurb}</p>
          <a
            className="button"
            href={SHOPIFY_AFFILIATE_URL}
            target="_blank"
            rel="sponsored noopener noreferrer"
          >
            {shopify.cta}
          </a>
          <p className="disclosure">{shopifyDisclosure}</p>
        </article>
      ) : null}

      {otherPartners.length > 0 ? (
        <ul className="partner-list">
          {otherPartners.map((partner) => (
            <li key={partner.id}>
              <a href={partner.url} rel="noopener noreferrer" target="_blank">
                <strong>{partner.name}</strong>
                <span>{partner.blurb}</span>
                <em>{partner.cta}</em>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="disclosure">{disclosure}</p>
    </aside>
  );
}

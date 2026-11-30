import type { PriceTier } from "../content/types";

export default function PriceTiers({ tiers, footnote }: { tiers: PriceTier[]; footnote?: string }) {
  return (
    <>
      <div className="row g-3">
        {tiers.map((tier) => (
          <div key={tier.name} className="col-md-4">
            <div className="card h-100">
              <div className="card-body p-4">
                <p className="h3 text-primary mb-2">{tier.price}</p>
                <h3 className="h6 fw-bold mb-1">{tier.name}</h3>
                <p className="mb-0 text-body-secondary">{tier.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {footnote && <p className="small text-body-secondary mt-2 mb-0">{footnote}</p>}
    </>
  );
}

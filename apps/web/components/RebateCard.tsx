import type { Rebate } from '../../../packages/shared/src/types'

interface RebateCardProps {
  rebate: Rebate
}

export default function RebateCard({ rebate }: RebateCardProps) {
  return (
    <article className="rebate-card">
      <div className="rebate-header">
        <span className="rebate-category">{rebate.category}</span>
        <span className="rebate-expiry">Expires {rebate.expiryDate}</span>
      </div>
      <h3>{rebate.productName}</h3>
      <p>{rebate.description}</p>
      <div className="rebate-footer">
        <span>{rebate.store}</span>
        <strong>{rebate.discountPercent}% off</strong>
      </div>
    </article>
  )
}

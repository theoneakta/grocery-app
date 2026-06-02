import type { Rebate } from '../packages/shared/src/types'

export const rebates: Rebate[] = [
  {
    id: 'qcrebate-1',
    category: 'Dairy',
    productName: 'Organic Milk',
    description: 'Eligible rebate on organic milk at select Quebec grocery stores.',
    store: 'IGA',
    discountPercent: 15,
    expiryDate: '2026-08-31',
    province: 'Quebec'
  },
  {
    id: 'qcrebate-2',
    category: 'Produce',
    productName: 'Locally grown apples',
    description: 'Rebate for local produce purchases over $20.',
    store: 'Metro',
    discountPercent: 10,
    expiryDate: '2026-07-15',
    province: 'Quebec'
  },
  {
    id: 'qcrebate-3',
    category: 'Bakery',
    productName: 'Whole grain bread',
    description: 'Instant rebate when adding whole grain products to your grocery list.',
    store: 'Super C',
    discountPercent: 20,
    expiryDate: '2026-09-01',
    province: 'Quebec'
  },
  {
    id: 'qcrebate-4',
    category: 'Pantry',
    productName: 'Canned soup family pack',
    description: 'Save on family-size canned goods during the rebate window.',
    store: 'Provigo',
    discountPercent: 12,
    expiryDate: '2026-10-15',
    province: 'Quebec'
  }
]

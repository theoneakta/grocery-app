export interface Rebate {
  id: string
  category: string
  productName: string
  description: string
  store: string
  discountPercent: number
  expiryDate: string
  province: string
}

export interface ListItem {
  id: string
  name: string
  quantity: number
  checked: boolean
  addedBy: string
}

export interface SharedList {
  id: string
  ownerId: string
  name: string
  createdAt: string
  updatedAt: string
  items: ListItem[]
}

export interface UserProfile {
  id: string
  email: string
  displayName: string
  provider: 'google' | 'facebook' | 'apple' | 'microsoft' | 'email'
}

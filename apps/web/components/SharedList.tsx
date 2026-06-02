'use client'

import { useEffect, useMemo, useState, type FormEvent } from 'react'
import type { ListItem } from '../../../packages/shared/src/types'

const STORAGE_KEY = 'grocery-app-shared-list-v1'

const defaultItems: ListItem[] = [
  { id: 'item-1', name: 'Milk', quantity: 2, checked: false, addedBy: 'Alex' },
  { id: 'item-2', name: 'Eggs', quantity: 12, checked: false, addedBy: 'Robin' },
  { id: 'item-3', name: 'Cheddar cheese', quantity: 1, checked: false, addedBy: 'Sam' }
]

function createListId(name: string) {
  return `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`
}

export default function SharedList() {
  const [items, setItems] = useState<ListItem[]>([])
  const [newItemName, setNewItemName] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [shareStatus, setShareStatus] = useState<string | null>(null)
  const [updatedAt, setUpdatedAt] = useState('Just now')

  const loadedItems = useMemo(() => items, [items])

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setItems(JSON.parse(saved))
      } else {
        setItems(defaultItems)
      }
    } catch {
      setItems(defaultItems)
    }
  }, [])

  useEffect(() => {
    if (!items.length) {
      return
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    setUpdatedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))
  }, [items])

  const addItem = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = newItemName.trim()
    if (!trimmed) {
      return
    }

    setItems((currentItems) => [
      ...currentItems,
      {
        id: createListId(trimmed),
        name: trimmed,
        quantity: quantity > 0 ? quantity : 1,
        checked: false,
        addedBy: 'You'
      }
    ])
    setNewItemName('')
    setQuantity(1)
  }

  const toggleItem = (itemId: string) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const removeItem = (itemId: string) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }

  const copyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setShareStatus('Link copied! Share it with collaborators.')
      window.setTimeout(() => setShareStatus(null), 2500)
    } catch {
      setShareStatus('Copy failed. Please share this page URL manually.')
    }
  }

  return (
    <div className="shared-list-shell">
      <div className="shared-list-header">
        <div>
          <p className="eyebrow">Shared grocery list</p>
          <h3>Weekly grocery list</h3>
          <p className="subtle-text">Add items, check them off, and copy a share link for friends.</p>
        </div>
        <div className="list-meta">
          <span>Updated {updatedAt}</span>
          <button type="button" className="secondary-button small" onClick={copyShareLink}>
            Copy share link
          </button>
        </div>
      </div>

      <form className="list-form" onSubmit={addItem}>
        <input
          value={newItemName}
          onChange={(event) => setNewItemName(event.target.value)}
          placeholder="Add a new item"
          className="list-input"
        />
        <input
          type="number"
          min={1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="list-quantity"
          aria-label="Quantity"
        />
        <button type="submit" className="primary-button">
          Add
        </button>
      </form>

      <div className="shared-list-card">
        {loadedItems.length ? (
          <ul className="shared-list-items">
            {loadedItems.map((item) => (
              <li key={item.id} className={`shared-list-item ${item.checked ? 'checked' : ''}`}>
                <button type="button" className="item-toggle" onClick={() => toggleItem(item.id)}>
                  {item.checked ? '✓' : ''}
                </button>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.quantity} ×</p>
                </div>
                <button type="button" className="item-remove" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="subtle-text">Your shared list is empty. Add an item to get started.</p>
        )}
      </div>

      <div className="list-hint">
        <p>Sign in to save this list for everyone and invite collaborators across devices.</p>
        {shareStatus ? <p className="auth-success">{shareStatus}</p> : null}
      </div>
    </div>
  )
}

import { useSyncExternalStore } from 'react'

/** Ingredients the builder offers, in stacking order from the bottom up. */
export type IngId = 'patty' | 'cheese' | 'bacon' | 'onion' | 'pickles' | 'tomato' | 'lettuce' | 'egg'

export const INGREDIENTS: { id: IngId; name: string; note: string; price: number; max: number }[] = [
  { id: 'patty', name: 'Blend da casa', note: '180 g de acém e peito, na chapa', price: 14, max: 3 },
  { id: 'cheese', name: 'Cheddar', note: 'Uma fatia por carne', price: 4, max: 1 },
  { id: 'bacon', name: 'Bacon', note: 'Defumado, em tiras crocantes', price: 6, max: 1 },
  { id: 'egg', name: 'Ovo', note: 'Gema mole', price: 4, max: 1 },
  { id: 'onion', name: 'Cebola', note: 'Em rodelas, crua ou na chapa', price: 2, max: 1 },
  { id: 'pickles', name: 'Picles', note: 'Pepino em conserva da casa', price: 2, max: 1 },
  { id: 'tomato', name: 'Tomate', note: 'Duas rodelas', price: 2, max: 1 },
  { id: 'lettuce', name: 'Alface', note: 'Americana', price: 1, max: 1 },
]

export const BASE_PRICE = 12 // pão brioche e molho da casa

export type Build = Record<IngId, number>

export const MENU: { id: string; name: string; text: string; build: Build }[] = [
  { id: 'classico', name: 'Clássico da Chapa', text: 'Blend, cheddar, alface, tomate e cebola no brioche.',
    build: { patty: 1, cheese: 1, bacon: 0, egg: 0, onion: 1, pickles: 0, tomato: 1, lettuce: 1 } },
  { id: 'bacon', name: 'Bacon Duplo', text: 'Duas carnes, duas fatias de cheddar e bacon crocante.',
    build: { patty: 2, cheese: 1, bacon: 1, egg: 0, onion: 0, pickles: 1, tomato: 0, lettuce: 0 } },
  { id: 'tudo', name: 'O da Casa', text: 'Tudo que tem na chapa, com ovo de gema mole.',
    build: { patty: 2, cheese: 1, bacon: 1, egg: 1, onion: 1, pickles: 1, tomato: 1, lettuce: 1 } },
  { id: 'smash', name: 'Smash Simples', text: 'Uma carne fina e cheddar. Para quem gosta do básico.',
    build: { patty: 1, cheese: 1, bacon: 0, egg: 0, onion: 0, pickles: 1, tomato: 0, lettuce: 0 } },
]

export const priceOf = (b: Build) =>
  BASE_PRICE + INGREDIENTS.reduce((sum, i) => sum + i.price * b[i.id], 0)

type State = { build: Build; menuId: string | null }
let state: State = { build: { ...MENU[0].build }, menuId: 'classico' }
const subs = new Set<() => void>()
export const setState = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((f) => f()) }
export const getState = () => state
export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => sel(state))
}

export function setIngredient(id: IngId, n: number) {
  const ing = INGREDIENTS.find((i) => i.id === id)!
  const v = Math.max(id === 'patty' ? 1 : 0, Math.min(ing.max, n))
  setState({ build: { ...state.build, [id]: v }, menuId: null })
}

/** scene effects driven by the page */
export const fx = { spin: 1 }

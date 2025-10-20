import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';
import type { PersistOptions } from 'zustand/middleware';

interface CartState {
    items: CartItem;
    addItem: (product: Product, quantity: number) => void;
    removeItem: (productId: number) => void;
    updateQuantity: (ProductId: number, quantity: number) => void;
    clearCart: () => void;
    getTotalItems: () => number;
    getSubTotal: () => number;
}

type CartPersist = CartState;

const PersistOptions: PersistOptions<CartState> = {
    name: 'e-commerce-cart',
    getStorage: () => localStorage,
    partialize: (state) => ({ items: state.items }),
}

export const useCartStore = create<CartState>()(
    persist((set, get) => ({

        items: [],

        addItem: (product, quantity) => {
            set((state) => {
                const existingItem = state.items.find(item => item.product.id === product.id)

                if (existingItem) {
                    return {
                        items: state.items.map(item =>
                            item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
                        ),
                    }
                } else {
                    return {
                        items: [...state.items, { product, quantity }],
                    }
                }
            })
        },
        removeItem: (productId) => {
            set((state) => ({
                items: state.items.filter(item => item.product.id !== productId)
            }))
        },

        clearCart: () => set({ items: [] }),

        updateQuantity: (productId, quantity) => {
            set((state) => {
                
                const newQuantity = Math.max(0, quantity);

                
                if (newQuantity === 0) {
                    return { items: state.items.filter(item => item.product.id !== productId) };
                }

                return {
                    items: state.items.map(item =>
                        item.product.id === productId
                            ? { ...item, quantity: newQuantity }
                            : item
                    ),
                };
            });
        },

        getTotalItems: () => {
            return get().items.reduce((total, item) => total + item.quantity, 0)
        },

        getSubTotal: () => {
            return get().items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
        },

    }),
        PersistOptions as PersistOptions<CartPersist>
    ))

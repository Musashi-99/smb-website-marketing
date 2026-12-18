import type { Item } from '@/lib/ai';

/** Invented demonstration data. Not customer data and not a claim about any business. */
export const items: Item[] = [
  { name: 'Coffee beans 1 kg', category: 'Beverages', supplier: 'Hill Roasters', price: 18, cost: 11, stock: 9, onOrder: 0, reorderAt: 8, leadDays: 5, weekly: [11, 12, 12, 14, 13, 15, 16, 17] },
  { name: 'Whole milk 1 L', category: 'Dairy', supplier: 'Green Valley Dairy', price: 1.6, cost: 1.1, stock: 34, onOrder: 0, reorderAt: 30, leadDays: 2, weekly: [88, 92, 90, 95, 97, 96, 101, 104] },
  { name: 'Butter 500 g', category: 'Dairy', supplier: 'Green Valley Dairy', price: 4.5, cost: 3.1, stock: 26, onOrder: 0, reorderAt: 10, leadDays: 2, weekly: [14, 13, 15, 14, 13, 14, 12, 13] },
  { name: 'Chocolate cake slice', category: 'Bakery', supplier: 'Oven House', price: 3.8, cost: 1.9, stock: 12, onOrder: 24, reorderAt: 15, leadDays: 1, weekly: [52, 49, 55, 58, 54, 60, 63, 61] },
  { name: 'Croissant', category: 'Bakery', supplier: 'Oven House', price: 2.4, cost: 1.0, stock: 8, onOrder: 0, reorderAt: 12, leadDays: 1, weekly: [70, 66, 68, 64, 61, 63, 58, 57] },
  { name: 'Green tea 100 bags', category: 'Beverages', supplier: 'Hill Roasters', price: 7.5, cost: 4.2, stock: 41, onOrder: 0, reorderAt: 10, leadDays: 5, weekly: [6, 7, 5, 6, 6, 5, 6, 5] },
  { name: 'Paper cups (50)', category: 'Supplies', supplier: 'PackRight', price: 2.9, cost: 1.7, stock: 6, onOrder: 0, reorderAt: 20, leadDays: 4, weekly: [21, 23, 22, 25, 24, 27, 26, 28] },
];

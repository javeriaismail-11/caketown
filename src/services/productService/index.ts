import type { Product, Category } from '../../types';
import { PRODUCTS, CATEGORIES } from '../../constants/mockData';
import { simulateNetworkLag } from '../api/client';

export const productService = {
  /**
   * Fetches all products
   */
  getProducts: async (): Promise<Product[]> => {
    return simulateNetworkLag(PRODUCTS);
  },

  /**
   * Fetches a specific product by ID
   */
  getProductById: async (id: string): Promise<Product | undefined> => {
    const product = PRODUCTS.find((p) => p.id === id);
    return simulateNetworkLag(product);
  },

  /**
   * Fetches all bakery categories
   */
  getCategories: async (): Promise<Category[]> => {
    return simulateNetworkLag(CATEGORIES);
  },

  /**
   * Fetches best seller products
   */
  getBestSellers: async (): Promise<Product[]> => {
    const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);
    return simulateNetworkLag(bestSellers);
  },
};

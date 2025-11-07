import { Product } from '../types/Product';


const API_URL = 'https://fakestoreapi.com/products?limit=10';

export const productService = { 
    fetchProducts: async (): Promise<Product[]> => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Falha ao buscar produtos. Tente novamente.');
        }
        const data = await response.json();
        return data;
      } catch (error: any) {
        console.error('Erro no ProductService:', error);
        throw error;
      }
    },
}
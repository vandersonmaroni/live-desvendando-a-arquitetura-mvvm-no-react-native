import React, { useEffect, useState } from "react";
import { Product } from "../model/types/Product";
import { productService } from "../model/services/ProductService";
import { Alert } from "react-native";

export const useProductListViewModel = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await productService.fetchProducts();
      setProducts(data);
    } catch (e: any) {
      setError(e.message || "Ocorreu um erro desconhecido.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    console.log(`[ViewModel] Produto adicionado: ${product.title}`);
    Alert.alert(
      "Carrinho",
      `"${product.title}" foi adicionado ao carrinho!`
    );
  };

  return {
    products,
    isLoading,
    error,
    loadProducts,
    handleAddToCart,
  };
};

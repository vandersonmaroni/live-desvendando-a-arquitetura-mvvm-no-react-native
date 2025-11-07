
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
  StyleSheet,
  Image,
  Alert, 
} from 'react-native';

// 1. TUDO NO MESMO ARQUIVO: A URL da API
const API_URL = 'https://fakestoreapi.com/products?limit=10';

// 2. TUDO NO MESMO ARQUIVO: A Tipagem (Model)
interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

// 3. TUDO NO MESMO ARQUIVO: O Componente (View)
export const ProductScreen = () => {
  // 4. TUDO NO MESMO ARQUIVO: O Gerenciamento de Estado
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 5. TUDO NO MESMO ARQUIVO: A Lógica de Busca de Dados (Fetch)
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error('Falha ao buscar produtos. Tente novamente.');
        }
        const data = await response.json();
        setProducts(data);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []); // Dependência vazia, roda só no mount

  // 6. TUDO NO MESMO ARQUIVO: A Lógica de "Negócio" (Ação)
  const handleAddToCart = (product: Product) => {
    // Lógica complexa poderia viver aqui...
    console.log(`Produto adicionado: ${product.title}`);
    Alert.alert(
      'Carrinho',
      `"${product.title}" foi adicionado ao carrinho!`
    );
  };

  // 7. TUDO NO MESMO ARQUIVO: A Lógica de Renderização Condicional
  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Carregando produtos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Erro: {error}</Text>
        {/* Aqui faltaria um botão de "Tentar Novamente", 
            o que adicionaria MAIS lógica de estado e funções aqui dentro. */}
      </View>
    );
  }

  // 8. TUDO NO MESMO ARQUIVO: O JSX (A View)
  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemDetails}>
              <Text style={styles.itemTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.itemPrice}>R$ {item.price.toFixed(2)}</Text>
              <Button
                title="Adicionar ao Carrinho"
                onPress={() => handleAddToCart(item)} // Chamando a lógica de negócio direto
              />
            </View>
          </View>
        )}
      />
    </View>
  );
};

// 9. TUDO NO MESMO ARQUIVO: A Estilização
const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  itemImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginRight: 10,
    borderRadius: 4,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e8b57',
    marginBottom: 10,
  },
});
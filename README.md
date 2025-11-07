
# Refatorando um App React Native com Padrão MVVM

Este repositório demonstra a refatoração de um aplicativo React Native simples, de uma abordagem monolítica para o padrão de arquitetura **Model-View-ViewModel (MVVM)**. O objetivo é ilustrar como o MVVM pode melhorar a organização, testabilidade e manutenibilidade do código.

## O Projeto

O aplicativo consiste em uma única tela que busca e exibe uma lista de produtos de uma API falsa (*Fake Store API*). O usuário pode ver os produtos e adicioná-los a um carrinho (simulado por um alerta).

## Motivação

A abordagem inicial, embora funcional para um app pequeno, mistura todas as responsabilidades em um único componente:

- **Busca de dados (API):** A URL e a lógica de `fetch` estão no componente.
- **Gerenciamento de estado:** `useState` para produtos, loading e erro estão no componente.
- **Lógica de negócio:** Funções como `handleAddToCart` estão no componente.
- **Renderização (View):** O JSX e a estilização estão todos no mesmo arquivo.

Isso gera forte acoplamento, dificulta testes e torna a manutenção complexa à medida que o app cresce.

## Estrutura de Arquivos

O repositório contém duas versões do projeto:

- **`mvvm-live`**: A versão original, com toda a lógica em um único arquivo (`ProductScreen.tsx`).
- **`mvvm-2`**: A versão refatorada com o padrão MVVM.

## Antes: A Abordagem Monolítica

Na versão `mvvm-live`, o arquivo `src/screens/ProductScreen.tsx` contém toda a lógica:

```tsx
// mvvm-live/src/screens/ProductScreen.tsx

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet, Image, Alert } from 'react-native';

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
      // ... lógica de fetch ...
    };
    fetchProducts();
  }, []);

  // 6. TUDO NO MESMO ARQUIVO: A Lógica de "Negócio" (Ação)
  const handleAddToCart = (product: Product) => {
    // ... lógica de adicionar ao carrinho ...
  };

  // ... resto do componente (renderização, estilos, etc.)
};
```

## Depois: A Arquitetura MVVM

A versão `mvvm-2` separa as responsabilidades em camadas claras:

### 1. Model

Representa os dados e a lógica de negócio.

- **`src/model/types/Product.ts`**: Define a interface (tipo) dos dados.

```ts
// mvvm-2/src/model/types/Product.ts
export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}
```

- **`src/model/services/ProductService.ts`**: Responsável por buscar os dados da API.

```ts
// mvvm-2/src/model/services/ProductService.ts
import { Product } from "../types/Product";

const API_URL = 'https://fakestoreapi.com/products?limit=20';

export const productService = {
  fetchProducts: async (): Promise<Product[]> => {
    // ... lógica de fetch ...
  },
};
```

### 2. ViewModel

Atua como um intermediário entre o **Model** e a **View**. Ele expõe os dados do Model de uma forma que a View possa consumir facilmente e contém a lógica de apresentação.

- **`src/viewmodel/useProductListViewModel.ts`**: Um *custom hook* que gerencia o estado e a lógica da tela.

```ts
// mvvm-2/src/viewmodel/useProductListViewModel.ts
import { useState, useEffect } from "react";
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
        // ... busca produtos usando o productService ...
    };

    const handleAddToCart = (product: Product) => {
        // ... lógica de adicionar ao carrinho ...
    };

    return {
        products,
        isLoading,
        error,
        loadProducts,
        handleAddToCart
    };
}
```

### 3. View

A camada de apresentação, responsável apenas por exibir os dados e delegar as ações do usuário para o **ViewModel**.

- **`src/screens/ProductScreen.tsx`**: O componente React, agora muito mais limpo e declarativo.

```tsx
// mvvm-2/src/screens/ProductScreen.tsx
import React from "react";
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet, Image } from "react-native";
import { useProductListViewModel } from "../viewmodel/useProductListViewModel";

export const ProductScreen = () => {
  const { products, isLoading, error, handleAddToCart } = useProductListViewModel();

  if (isLoading && products.length === 0) {
    // ... renderiza indicador de loading ...
  }

  if (error) {
    // ... renderiza mensagem de erro ...
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            {/* ... renderiza o item do produto ... */}
            <Button
              title="Adicionar ao Carrinho"
              onPress={() => handleAddToCart(item)} // Delega a ação para o ViewModel
            />
          </View>
        )}
      />
    </View>
  );
};
```

## Benefícios do MVVM

- **Separação de Responsabilidades:** Cada camada tem um papel claro, facilitando o entendimento.
- **Testabilidade:** A lógica no ViewModel (`useProductListViewModel`) e no Model (`productService`) pode ser testada de forma isolada, sem a necessidade de renderizar componentes UI.
- **Manutenibilidade:** Alterar a UI não exige mudanças na lógica de negócio, e vice-versa.
- **Reutilização:** A lógica do ViewModel pode ser reutilizada por outras Views.

## Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/react-native-mvvm.git
   ```

2. **Navegue até a pasta do projeto desejado:**
   ```bash
   cd react-native-mvvm/mvvm-2 
   # ou
   cd react-native-mvvm/mvvm-live
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o aplicativo (Expo):**
   ```bash
   npm start
   ```

   Escaneie o QR Code com o app Expo Go no seu celular ou execute em um emulador.

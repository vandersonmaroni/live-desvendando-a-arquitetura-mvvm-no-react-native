import { renderHook, waitFor } from '@testing-library/react-native';
import { act } from 'react-test-renderer'; 
import { useProductListViewModel } from './useProductListViewModel';
import { productService } from '../model/services/ProductService';
import { Alert } from 'react-native';
import { Product } from '../model/types/Product';

jest.mock('../model/services/ProductService');

jest.spyOn(Alert, 'alert');

const mockedProductService = productService as jest.Mocked<typeof productService>;

const MOCK_PRODUCTS: Product[] = [
  { id: 1, title: 'Produto Falso 1', price: 10, image: '', description: '', category: '' },
  { id: 2, title: 'Produto Falso 2', price: 20, image: '', description: '', category: '' },
];

const MOCK_ERROR = new Error('Erro de API Falso');

beforeEach(() => {
  jest.clearAllMocks();
  mockedProductService.fetchProducts.mockReset();
});

test('deve buscar produtos com sucesso e atualizar o estado', async () => {
  mockedProductService.fetchProducts.mockResolvedValue(MOCK_PRODUCTS);

  const { result } = renderHook(() => useProductListViewModel());

  await waitFor(() => {
    expect(result.current.isLoading).toBe(false);
    expect(result.current.products).toEqual(MOCK_PRODUCTS);
    expect(result.current.error).toBe(null);
  });
});

test('deve tratar o erro da API corretamente', async () => {
  mockedProductService.fetchProducts.mockRejectedValue(MOCK_ERROR);

  const { result } = renderHook(() => useProductListViewModel());

  expect(result.current.isLoading).toBe(true);

  await waitFor(() => {
    expect(result.current.isLoading).toBe(false);
    expect(result.current.products.length).toBe(0);
    expect(result.current.error).toBe(MOCK_ERROR.message);
  });
});

test('deve chamar Alert.alert ao executar handleAddToCart', async () => {
  const { result } = renderHook(() => useProductListViewModel());
  const testProduct = MOCK_PRODUCTS[0];

  act(() => {
    result.current.handleAddToCart(testProduct);
  });

  expect(Alert.alert).toHaveBeenCalledTimes(1);
  expect(Alert.alert).toHaveBeenCalledWith(
    'Carrinho',
    `"${testProduct.title}" foi adicionado ao carrinho!`
  );
});

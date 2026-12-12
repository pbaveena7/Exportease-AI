import { apiClient } from './axiosInstance';
import { ProductDTO, CreateProductPayload, ApiResponse } from '@/types';

export const productApi = {
  getProducts: async (signal?: AbortSignal): Promise<ProductDTO[]> => {
    const res = await apiClient.get<ApiResponse<ProductDTO[]>>('/products', { signal });
    return res.data.data;
  },

  getProduct: async (productId: string, signal?: AbortSignal): Promise<ProductDTO> => {
    const res = await apiClient.get<ApiResponse<ProductDTO>>(`/products/${productId}`, { signal });
    return res.data.data;
  },

  createProduct: async (payload: CreateProductPayload): Promise<ProductDTO> => {
    const res = await apiClient.post<ApiResponse<ProductDTO>>('/products', payload);
    return res.data.data;
  },
};

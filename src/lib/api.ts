// API configuration
const API_BASE_URL = import.meta.env.VITE_API_URL;
const API_TOKEN = import.meta.env.VITE_STRAPI_TOKEN;

// Types
export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  image?: {
    id: number;
    url: string;
    name: string;
    mime: string;
  };
  available: boolean;
  category?: {
    id: number;
    name: string;
    description?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
  image?: {
    id: number;
    url: string;
    name: string;
    mime: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Call {
  id: number;
  tableNumber: number;
  message?: string;
  status: 'pending' | 'completed';
  createdAt: string;
  updatedAt: string;
}

// API response wrapper
interface ApiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

// Generic API client
class ApiClient {
  private baseURL: string;
  private token: string;

  constructor(baseURL: string, token: string) {
    this.baseURL = baseURL;
    this.token = token;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseURL}/api${endpoint}`;
    
    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`,
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  // Products
  async getProducts(params?: { 
    category?: number; 
    available?: boolean;
    populate?: string;
  }): Promise<ApiResponse<Product[]>> {
    const searchParams = new URLSearchParams();
    
    if (params?.category) {
      searchParams.append('filters[category][id][$eq]', params.category.toString());
    }
    
    if (params?.available !== undefined) {
      searchParams.append('filters[available][$eq]', params.available.toString());
    }
    
    if (params?.populate) {
      searchParams.append('populate', params.populate);
    }

    const query = searchParams.toString();
    return this.request<ApiResponse<Product[]>>(`/products${query ? `?${query}` : ''}`);
  }

  async getProduct(id: number): Promise<ApiResponse<Product>> {
    return this.request<ApiResponse<Product>>(`/products/${id}?populate=*`);
  }

  async createProduct(productData: {
    name: string;
    price: number;
    description?: string;
    imageUrl?: string;
    available?: boolean;
    category?: number;
  }): Promise<ApiResponse<Product>> {
    return this.request<ApiResponse<Product>>('/products', {
      method: 'POST',
      body: JSON.stringify({ data: productData }),
    });
  }

  async updateProduct(id: number, productData: Partial<{
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    available: boolean;
    category: number;
  }>): Promise<ApiResponse<Product>> {
    return this.request<ApiResponse<Product>>(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ data: productData }),
    });
  }

  async deleteProduct(id: number): Promise<void> {
    return this.request<void>(`/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Categories
  async getCategories(): Promise<ApiResponse<Category[]>> {
    return this.request<ApiResponse<Category[]>>('/categories?populate=image');
  }

  async getCategory(id: number): Promise<ApiResponse<Category>> {
    return this.request<ApiResponse<Category>>(`/categories/${id}`);
  }

  async createCategory(categoryData: {
    name: string;
    description?: string;
  }): Promise<ApiResponse<Category>> {
    return this.request<ApiResponse<Category>>('/categories', {
      method: 'POST',
      body: JSON.stringify({ data: categoryData }),
    });
  }

  async updateCategory(id: number, categoryData: Partial<{
    name: string;
    description: string;
  }>): Promise<ApiResponse<Category>> {
    return this.request<ApiResponse<Category>>(`/categories/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ data: categoryData }),
    });
  }

  async deleteCategory(id: number): Promise<void> {
    return this.request<void>(`/categories/${id}`, {
      method: 'DELETE',
    });
  }

  // Calls
  async getCalls(params?: { 
    status?: 'pending' | 'completed';
  }): Promise<ApiResponse<Call[]>> {
    try {
      const searchParams = new URLSearchParams();
      
      if (params?.status) {
        searchParams.append('filters[status][$eq]', params.status);
      }

      const query = searchParams.toString();
      return await this.request<ApiResponse<Call[]>>(`/calls${query ? `?${query}` : ''}`);
    } catch (error) {
      
      // Mode fallback : récupérer les appels du localStorage
      const localCalls = JSON.parse(localStorage.getItem('local-calls') || '[]');
      let filteredCalls = localCalls;
      
      if (params?.status) {
        filteredCalls = localCalls.filter((call: Call) => call.status === params.status);
      }
      
      return {
        data: filteredCalls,
        meta: {
          pagination: {
            page: 1,
            pageSize: 25,
            pageCount: 1,
            total: filteredCalls.length
          }
        }
      };
    }
  }

  async createCall(callData: {
    tableNumber: number;
    message?: string;
    latitude: number;
    longitude: number;
  }): Promise<ApiResponse<Call>> {
    try {
      return await this.request<ApiResponse<Call>>('/calls', {
        method: 'POST',
        body: JSON.stringify({ 
          data: {
            ...callData,
            status: 'pending'
          }
        }),
      });
    } catch (error) {
      
      // Mode fallback : simuler la création d'un appel
      const mockCall: Call = {
        id: Date.now(),
        documentId: Date.now(),
        tableNumber: callData.tableNumber,
        message: callData.message || `Appel de la table ${callData.tableNumber}`,
        status: 'pending',
        latitude: callData.latitude,
        longitude: callData.longitude,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      // Stocker localement pour le dashboard
      const localCalls = JSON.parse(localStorage.getItem('local-calls') || '[]');
      localCalls.push(mockCall);
      localStorage.setItem('local-calls', JSON.stringify(localCalls));
      
      return {
        data: mockCall,
        meta: {}
      };
    }
  }

  async updateCallStatus(id: number, status: 'pending' | 'completed'): Promise<ApiResponse<Call>> {
    return this.request<ApiResponse<Call>>(`/calls/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ 
        data: { status }
      }),
    });
  }

  async deleteCall(id: number): Promise<void> {
    return this.request<void>(`/calls/${id}`, {
      method: 'DELETE',
    });
  }
}

// Export singleton instance
export const apiClient = new ApiClient(API_BASE_URL, API_TOKEN);

// Export convenience functions
export const api = {
  products: {
    getAll: (params?: Parameters<typeof apiClient.getProducts>[0]) => apiClient.getProducts(params),
    getById: (id: number) => apiClient.getProduct(id),
    create: (data: Parameters<typeof apiClient.createProduct>[0]) => apiClient.createProduct(data),
    update: (id: number, data: Parameters<typeof apiClient.updateProduct>[1]) => apiClient.updateProduct(id, data),
    delete: (id: number) => apiClient.deleteProduct(id),
  },
  categories: {
    getAll: () => apiClient.getCategories(),
    getById: (id: number) => apiClient.getCategory(id),
    create: (data: Parameters<typeof apiClient.createCategory>[0]) => apiClient.createCategory(data),
    update: (id: number, data: Parameters<typeof apiClient.updateCategory>[1]) => apiClient.updateCategory(id, data),
    delete: (id: number) => apiClient.deleteCategory(id),
  },
  calls: {
    getAll: (params?: Parameters<typeof apiClient.getCalls>[0]) => apiClient.getCalls(params),
    create: (data: Parameters<typeof apiClient.createCall>[0]) => apiClient.createCall(data),
    updateStatus: (id: number, status: 'pending' | 'completed') => apiClient.updateCallStatus(id, status),
    delete: (id: number) => apiClient.deleteCall(id),
  },
};

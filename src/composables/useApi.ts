import { useAuthStore } from '@/stores/auth';

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  [key: string]: any;
}

export function useApi() {
  const authStore = useAuthStore();

  const request = async <T = any>(url: string, options: RequestInit = {}): Promise<ApiResponse<T>> => {
    const headers = new Headers(options.headers);
    if (authStore.token) {
      headers.append('Authorization', `Bearer ${authStore.token}`);
    }
    
    // Set Content-Type to json if body is present and not FormData
    if (options.body && typeof options.body === 'string' && !headers.has('Content-Type')) {
        headers.append('Content-Type', 'application/json');
    }

    try {
      const response = await fetch(`/api${url}`, {
        ...options,
        headers,
      });

      if (response.status === 401) {
        authStore.logout();
        return { success: false, error: 'Unauthorized' };
      }

      let data: any;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }
      
      // If the backend returns { success: true, data: ... } or similar structure
      // we can just return it. However, if the backend returns raw data, wrap it.
      // Based on our controllers, we return { success: true, data: ... } or { success: false, error: ... }
      if (typeof data === 'object' && data !== null && 'success' in data) {
          return data;
      }

      // Fallback if backend just returns data
      if (response.ok) {
          return { success: true, data };
      }

      return { success: false, error: data.error || data.message || 'Request failed' };
    } catch (e: any) {
        return { success: false, error: e.message || 'Network error' };
    }
  };

  const get = <T = any>(url: string) => request<T>(url, { method: 'GET' });
  
  const post = <T = any>(url: string, body: any) => request<T>(url, { 
      method: 'POST', 
      body: body instanceof FormData ? body : JSON.stringify(body) 
  });
  
  const put = <T = any>(url: string, body: any) => request<T>(url, { 
      method: 'PUT', 
      body: body instanceof FormData ? body : JSON.stringify(body) 
  });

  const patch = <T = any>(url: string, body: any) => request<T>(url, { 
      method: 'PATCH', 
      body: body instanceof FormData ? body : JSON.stringify(body) 
  });

  const del = <T = any>(url: string) => request<T>(url, { method: 'DELETE' });

  return { get, post, put, patch, delete: del, del };
}

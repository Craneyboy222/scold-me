/* API types */

/**
 * Generic API response.
 */
export interface ApiResponse<T> {
  data: T;
  error?: string;
}

/**
 * API response for paginated data.
 */
export interface PaginatedApiResponse<T> extends ApiResponse<T> {
  total: number;
  page: number;
  pageSize: number;
}
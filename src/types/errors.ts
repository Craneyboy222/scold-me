/* Error types */

/**
 * Represents a generic application error.
 */
export interface AppError {
  message: string;
  code: string;
  details?: string;
}

/**
 * Represents an error occurring during authentication.
 */
export interface AuthError extends AppError {
  code: 'AUTH_INVALID_CREDENTIALS' | 'AUTH_EXPIRED_TOKEN' | 'AUTH_USER_NOT_FOUND';
}

/**
 * Represents an error occurring during a database operation.
 */
export interface DatabaseError extends AppError {
  code: 'DB_CONNECTION_FAILED' | 'DB_QUERY_FAILED';
}
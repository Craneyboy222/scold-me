/* Authentication types */

/**
 * Represents the payload of a JWT token.
 */
export interface JWTPayload {
  userId: number;
  email: string;
  exp: number; // Expiry time in UNIX timestamp
}

/**
 * Represents a login request.
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Represents a registration request.
 */
export interface RegistrationRequest {
  name: string;
  email: string;
  password: string;
}
/** The signed-in user's public profile (never contains tokens). */
export type AuthUser = {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

/* ---------- DummyJSON request/response shapes ---------- */

export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = AuthUser & AuthTokens;

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

/** POST /users/add echoes the user back with a new id (not persisted). */
export type RegisterResponse = Omit<RegisterRequest, 'password'> & {
  id: number;
};

export const toAuthUser = ({
  id,
  username,
  firstName,
  lastName,
  email,
  image,
}: AuthUser): AuthUser => ({
  id,
  username,
  firstName,
  lastName,
  email,
  image,
});

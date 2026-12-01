import { dummyJsonApi } from '../../../services/api/dummyJsonApi';
import type {
  AuthTokens,
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types';

/** How long DummyJSON access tokens stay valid. */
const TOKEN_LIFETIME_MINUTES = 60;

export const authApi = dummyJsonApi.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: body => ({
        url: 'auth/login',
        method: 'POST',
        body: { ...body, expiresInMins: TOKEN_LIFETIME_MINUTES },
      }),
    }),

    /** Simulated: DummyJSON returns the new user but does not persist it. */
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: body => ({ url: 'users/add', method: 'POST', body }),
    }),

    refresh: builder.mutation<AuthTokens, string>({
      query: refreshToken => ({
        url: 'auth/refresh',
        method: 'POST',
        body: { refreshToken, expiresInMins: TOKEN_LIFETIME_MINUTES },
      }),
    }),

    /** Takes the token explicitly, since tokens live only in the Keychain. */
    me: builder.query<AuthUser, string>({
      query: accessToken => ({
        url: 'auth/me',
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
    }),
  }),
});

/* Login goes through the `login` thunk (it also writes the Keychain). */
export const { useRegisterMutation } = authApi;

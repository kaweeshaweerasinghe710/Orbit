import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from '../../config/api';

export const dummyJsonApi = createApi({
  reducerPath: 'dummyJsonApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_CONFIG.dummyJsonBaseUrl,
    timeout: API_CONFIG.requestTimeoutMs,
  }),
  endpoints: () => ({}),
});

import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG } from '../../config/api';


export const spaceflightApi = createApi({
  reducerPath: 'spaceflightApi',
  baseQuery: fetchBaseQuery({
    baseUrl: API_CONFIG.spaceflightBaseUrl,
    timeout: API_CONFIG.requestTimeoutMs,
  }),
  tagTypes: ['Article'],
  endpoints: () => ({}),
});

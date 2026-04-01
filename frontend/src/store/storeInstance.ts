import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import quoteReducer from './slices/quoteSlice';
import { setStoreInstance } from '../api/axios';

// Development mode detection - optimized for Vite
const isDev = !import.meta.env.PROD;

export const store = configureStore({
  reducer: {
    auth: authReducer,
    quotes: quoteReducer,
  },
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: isDev,
});

// Set the store instance in axios to avoid circular dependency
setStoreInstance(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

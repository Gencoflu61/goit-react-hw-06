// store.js - Redux store yapılandırması
import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage'; // localStorage kullanacağız

// Reducer'ları import edeceğiz
import contactsReducer from './contactsSlice';
import filtersReducer from './filtersSlice';

// Contacts için persist yapılandırması
const contactsPersistConfig = {
  key: 'contacts',      // localStorage key'i
  storage,              // localStorage
  whitelist: ['items'], // Sadece items'ı persist et
};

// Persist reducer oluştur
const persistedContactsReducer = persistReducer(
  contactsPersistConfig, 
  contactsReducer
);

// Store'u oluştur
export const store = configureStore({
  reducer: {
    contacts: persistedContactsReducer, // Persist edilmiş contacts
    filters: filtersReducer,            // Normal filters
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

// Persistor'u oluştur
export const persistor = persistStore(store);
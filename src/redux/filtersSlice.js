// filtersSlice.js - Filtreler için Redux slice
import { createSlice } from '@reduxjs/toolkit';

// Başlangıç state'i
const initialState = {
  name: ""
};

// Slice oluştur
const filtersSlice = createSlice({
  name: 'filters',      // Slice adı
  initialState,         // Başlangıç state'i
  reducers: {
    // Filtreyi değiştir
    changeFilter: (state, action) => {
      state.name = action.payload;
    },
  },
});

// Actions'ı export et
export const { changeFilter } = filtersSlice.actions;

// Selector'ları export et
export const selectNameFilter = (state) => state.filters.name;

// Reducer'ı export et
export default filtersSlice.reducer;
// contactsSlice.js - Kişiler için Redux slice
import { createSlice } from '@reduxjs/toolkit';
import { nanoid } from 'nanoid';

// Başlangıç state'i
const initialState = {
  items: [
    // Örnek veriler
    {
      id: '1',
      name: 'Rosie Simpson',
      number: '459-12-56'
    },
    {
      id: '2', 
      name: 'Hermione Kline',
      number: '443-89-12'
    },
    {
      id: '3',
      name: 'Eden Clements', 
      number: '645-17-79'
    }
  ]
};

// Slice oluştur
const contactsSlice = createSlice({
  name: 'contacts',      // Slice adı
  initialState,          // Başlangıç state'i
  reducers: {
    // Yeni kişi ekle
    addContact: {
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
      prepare: (name, number) => {
        return {
          payload: {
            id: nanoid(), // Benzersiz ID oluştur
            name,
            number,
          },
        };
      },
    },
    
    // Kişi sil
    deleteContact: (state, action) => {
      const contactId = action.payload;
      state.items = state.items.filter(contact => contact.id !== contactId);
    },
  },
});

// Actions'ı export et
export const { addContact, deleteContact } = contactsSlice.actions;

// Selector'ları export et
export const selectContacts = (state) => state.contacts.items;

// Reducer'ı export et
export default contactsSlice.reducer;
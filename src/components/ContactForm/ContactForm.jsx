// ContactForm.jsx - Yeni kişi ekleme formu
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact, selectContacts } from '../../redux/contactsSlice';
import css from './ContactForm.module.css';

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);
  
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');

  // Form gönderildiğinde
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Input'ları temizle
    const trimmedName = name.trim();
    const trimmedNumber = number.trim();

    // Validasyon
    if (!trimmedName || !trimmedNumber) {
      alert('Lütfen tüm alanları doldurun!');
      return;
    }

    // Aynı isimde kişi var mı kontrol et
    const isDuplicate = contacts.some(
      contact => contact.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      alert(`${trimmedName} zaten rehberde mevcut!`);
      return;
    }

    // Redux'a kişi ekle
    dispatch(addContact(trimmedName, trimmedNumber));
    
    // Formu temizle
    setName('');
    setNumber('');
  };

  return (
    <form onSubmit={handleSubmit} className={css.form}>
      <h2 className={css.title}>Yeni Kişi Ekle</h2>
      
      <div className={css.formGroup}>
        <label htmlFor="name" className={css.label}>
          İsim:
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={css.input}
          placeholder="Örn: Ahmet Yılmaz"
          required
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="number" className={css.label}>
          Telefon:
        </label>
        <input
          id="number"
          type="tel"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          className={css.input}
          placeholder="Örn: 555-123-4567"
          required
        />
      </div>

      <button type="submit" className={css.submitButton}>
        Kişiyi Ekle
      </button>
    </form>
  );
}
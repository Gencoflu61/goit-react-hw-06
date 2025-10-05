// ContactList.jsx - Kişi listesi
import { useSelector } from 'react-redux';
import { selectContacts } from '../../redux/contactsSlice';
import { selectNameFilter } from '../../redux/filtersSlice';
import Contact from '../Contact/Contact';
import css from './ContactList.module.css';

export default function ContactList() {
  // Store'dan verileri al
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter);

  // Filtrelenmiş kişileri hesapla
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredContacts.length === 0) {
    return (
      <div className={css.contactList}>
        <h2 className={css.title}>Kişi Listesi</h2>
        <p className={css.emptyMessage}>
          {contacts.length === 0 
            ? 'Rehberde hiç kişi yok.' 
            : `"${filter}" için kişi bulunamadı.`
          }
        </p>
      </div>
    );
  }

  return (
    <div className={css.contactList}>
      <h2 className={css.title}>
        Kişi Listesi ({filteredContacts.length} kişi)
      </h2>
      <ul className={css.list}>
        {filteredContacts.map(contact => (
          <Contact
            key={contact.id}
            contact={contact}
          />
        ))}
      </ul>
    </div>
  );
}
// Contact.jsx - Tek kişi kartı
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import css from './Contact.module.css';

export default function Contact({ contact }) {
  const dispatch = useDispatch();

  // Kişiyi sil
  const handleDelete = () => {
    if (window.confirm(`${contact.name} kişisini silmek istediğinizden emin misiniz?`)) {
      dispatch(deleteContact(contact.id));
    }
  };

  return (
    <li className={css.contact}>
      <div className={css.info}>
        <span className={css.name}>{contact.name}</span>
        <span className={css.number}>{contact.number}</span>
      </div>
      <button
        type="button"
        className={css.deleteButton}
        onClick={handleDelete}
      >
        Sil
      </button>
    </li>
  );
}
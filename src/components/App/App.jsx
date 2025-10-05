// App.jsx - Ana uygulama bileşeni
import ContactForm from '../ContactForm/ContactForm';
import SearchBox from '../SearchBox/SearchBox';
import ContactList from '../ContactList/ContactList';
import css from './App.module.css';

export default function App() {
  return (
    <div className={css.app}>
      <h1 className={css.appTitle}>📒 İletişim Kitabı</h1>
      
      <ContactForm />
      <SearchBox />
      <ContactList />
    </div>
  );
}
// SearchBox.jsx - Arama kutusu
import { useDispatch, useSelector } from 'react-redux';
import { changeFilter, selectNameFilter } from '../../redux/filtersSlice';
import css from './SearchBox.module.css';

export default function SearchBox() {
  const dispatch = useDispatch();
  const filter = useSelector(selectNameFilter);

  // Input değiştiğinde filtreyi güncelle
  const handleChange = (e) => {
    dispatch(changeFilter(e.target.value));
  };

  return (
    <div className={css.searchBox}>
      <h3 className={css.title}>Kişi Ara</h3>
      <input
        type="text"
        value={filter}
        onChange={handleChange}
        placeholder="İsim ile ara..."
        className={css.input}
      />
    </div>
  );
}
// main.jsx - Ana giriş noktası
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './redux/store';
import App from './components/App/App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Redux Provider - Tüm uygulamayı sarmalar */}
    <Provider store={store}>
      {/* Redux Persist - localStorage senkronizasyonu */}
      <PersistGate loading={<div>🔄 Yükleniyor...</div>} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </React.StrictMode>,
);
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import viVN from 'antd/locale/vi_VN';
import App from './App';
import './styles/main.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: '#126455',
          borderRadius: 10,
          controlHeight: 44,
          fontSize: 16,
          colorText: '#122f29',
          colorBorder: '#81968f',
          colorTextPlaceholder: '#647671',
          colorError: '#ae2727',
          fontFamily: 'Segoe UI, Arial, sans-serif',
        },
      }}
    >
      <App />
    </ConfigProvider>
  </BrowserRouter>,
);

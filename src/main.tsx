import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import App from './App';
import './styles/main.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ConfigProvider theme={{ token: { colorPrimary: '#126455', borderRadius: 10 } }}>
      <App />
    </ConfigProvider>
  </BrowserRouter>,
);

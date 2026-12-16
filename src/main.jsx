import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/extras.css';
import './styles/explore.css';
import './styles/monitoring-extra.css';
import './styles/games.css';
import './styles/yagui.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

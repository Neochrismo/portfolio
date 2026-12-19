import React from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { AlertProvider } from './context/alertContext';
import { ColorModeProvider } from './components/color-mode';
import system from './component/theme.jsx';
import { ChakraProvider } from '@chakra-ui/react';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <AlertProvider>
          <App />
        </AlertProvider>
      </ColorModeProvider>
    </ChakraProvider>
  </React.StrictMode>
);

import { StrictMode } from 'react';
import React from 'react';
import { createRoot } from 'react-dom/client'
import ReactDom from 'react-dom';
import { BrowserRouter }  from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { CattleProvider } from './context/CattleContext';
import { UserProvider } from './context/UserContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <React.StrictMode>
  <BrowserRouter>  
  <UserProvider>
  <CattleProvider>
  <App />
  </CattleProvider>
  </UserProvider>
</BrowserRouter>   
 </React.StrictMode>
 </StrictMode>
 
);


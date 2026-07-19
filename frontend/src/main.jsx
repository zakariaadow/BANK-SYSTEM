import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={8}
      containerClassName=""
      containerStyle={{}}
      toastOptions={{
        // Define default options
        className: '',
        duration: 5000,
        style: {
          background: '#363636',
          color: '#fff',
          padding: '16px',
          borderRadius: '8px',
        },
        // Custom success toast
        success: {
          duration: 3000,
          style: {
            background: '#22c55e',
            color: '#fff',
          },
          icon: '✅',
        },
        // Custom error toast
        error: {
          duration: 4000,
          style: {
            background: '#ef4444',
            color: '#fff',
          },
          icon: '❌',
        },
        // Custom loading toast
        loading: {
          duration: 2000,
          style: {
            background: '#3b82f6',
            color: '#fff',
          },
        },
      }}
    />
  </React.StrictMode>
);
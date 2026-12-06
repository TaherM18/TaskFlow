import './style.css';
import { mountApp } from './app.js';

const appRoot = document.querySelector('#app');

if (!appRoot) {
    throw new Error('Application root element not found.');
}

mountApp(appRoot);

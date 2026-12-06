import { renderAppLayout } from './layouts/app-layout.js';
import { createIcons, Menu, Sun } from 'lucide';

export function mountApp(rootElement) {
    rootElement.innerHTML = renderAppLayout();
    createIcons({
        icons: {
            Menu,
            Sun,
        },
    });
}

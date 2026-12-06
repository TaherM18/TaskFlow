import { renderAppLayout } from './layouts/app-layout.js';

export function mountApp(rootElement) {
    rootElement.innerHTML = renderAppLayout();
}

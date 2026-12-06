
import { createIcons, Menu, Sun } from 'lucide';
import { renderAppLayout } from './layouts/app-layout.js';
import { DashboardPage } from './pages/dashboard-page.js';
import { PlaceholderPage } from './pages/placeholder-page.js';
import { createRouter } from './router/router.js';

const routes = {
    '/': {
        path: '/dashboard',
        title: 'Dashboard',
        render: DashboardPage,
    },
    '/dashboard': {
        path: '/dashboard',
        title: 'Dashboard',
        render: DashboardPage,
    },
    '/tasks': {
        path: '/tasks',
        title: 'All Tasks',
        render: () =>
            PlaceholderPage({
                title: 'All Tasks',
                description: 'Manage and organize all your tasks.',
            }),
    },
    '/categories': {
        path: '/categories',
        title: 'Categories',
        render: () =>
            PlaceholderPage({
                title: 'Categories',
                description: 'Organize your tasks into categories.',
            }),
    },
    '/settings': {
        path: '/settings',
        title: 'Settings',
        render: () =>
            PlaceholderPage({
                title: 'Settings',
                description: 'Manage your application preferences.',
            }),
    },
};

const fallbackRoute = {
    path: null,
    title: 'Page Not Found',
    render: () =>
        PlaceholderPage({
            title: 'Page Not Found',
            description: 'The requested page does not exist.',
        }),
};

export function mountApp(rootElement) {
    rootElement.innerHTML = renderAppLayout();

    const pageOutlet = rootElement.querySelector('#page-outlet');
    // const pageTitle = rootElement.querySelector('#page-title');
    const navigationLinks = rootElement.querySelectorAll('a[data-link]');
    const drawerToggle = rootElement.querySelector('#app-drawer');

    const router = createRouter({
        routes,
        fallbackRoute,
        onRouteChange(route) {
            pageOutlet.innerHTML = route.render();
            // pageTitle.textContent = route.title;

            navigationLinks.forEach((link) => {
                const isActive = link.getAttribute('href') === route.path;

                link.classList.toggle('active', isActive);

                if (isActive) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });

            if (drawerToggle) {
                drawerToggle.checked = false;
            }

            createIcons({
                icons: {
                    Menu,
                    Sun,
                },
            });
        },
    });

    router.start();
}

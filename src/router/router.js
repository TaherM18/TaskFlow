export function createRouter({ routes, fallbackRoute, onRouteChange }) {
    let isStarted = false;

    function normalizePath(pathname) {
        return pathname.replace(/\/+$/, '') || '/';
    }

    function renderCurrentRoute() {
        const pathname = normalizePath(window.location.pathname);
        const route = routes[pathname] ?? fallbackRoute;

        onRouteChange(route, pathname);
    }

    function navigate(destination) {
        const url = new URL(destination, window.location.origin);

        if (url.origin !== window.location.origin) {
            return;
        }

        const newUrl = `${url.pathname}${url.search}${url.hash}`;

        window.history.pushState({}, '', newUrl);

        renderCurrentRoute();
    }

    function handleLinkClick(event) {
        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        if (!(event.target instanceof Element)) {
            return;
        }

        const link = event.target.closest('a[data-link]');

        if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) {
            return;
        }

        const url = new URL(link.href);

        if (url.origin !== window.location.origin) {
            return;
        }

        event.preventDefault();

        navigate(`${url.pathname}${url.search}${url.hash}`);
    }

    function start() {
        if (isStarted) {
            return;
        }

        isStarted = true;

        document.addEventListener('click', handleLinkClick);
        window.addEventListener('popstate', renderCurrentRoute);

        renderCurrentRoute();
    }

    return { start, navigate };
}

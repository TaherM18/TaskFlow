const STORAGE_KEY = 'store';

export function getStoreState() {
    const storedState = localStorage.getItem(STORAGE_KEY);

    if (!storedState) {
        return {
            categories: [],
            tasks: [],
        };
    }

    return JSON.parse(storedState);
}

export function setStoreState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

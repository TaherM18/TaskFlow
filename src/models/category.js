export const DEFAULT_CATEGORIES = [
    {
        name: 'Work',
        color: '#3B82F6',
        icon: 'briefcase',
        isDefault: true,
    },
    {
        name: 'Personal',
        color: '#10B981',
        icon: 'user',
        isDefault: true,
    },
    {
        name: 'Shopping',
        color: '#F59E0B',
        icon: 'shopping-cart',
        isDefault: true,
    },
    {
        name: 'Health',
        color: '#EF4444',
        icon: 'heart-pulse',
        isDefault: true,
    },
    {
        name: 'Education',
        color: '#8B5CF6',
        icon: 'graduation-cap',
        isDefault: true,
    },
];

export function createCategory({ name, color, icon, isDefault = false }) {
    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        name,
        color,
        icon,
        isDefault,
        createdAt: now,
        updatedAt: now,
    };
}

export function createDefaultCategories() {
    // Convert DEFAULT_CATEGORIES into complete category records.
    return DEFAULT_CATEGORIES.map((category) => createCategory(category));
}

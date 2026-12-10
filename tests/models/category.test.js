import { describe, it, expect } from 'vitest';
import {
    createCategory,
    createDefaultCategories,
    DEFAULT_CATEGORIES,
} from '../../src/models/category.js';

describe('createCategory', () => {
    it('should create a category with the provided values', () => {
        const category = createCategory({
            name: 'Development',
            color: '#3B82F6',
            icon: 'code',
        });

        expect(category.name).toBe('Development');
        expect(category.color).toBe('#3B82F6');
        expect(category.icon).toBe('code');
        expect(category.isDefault).toBe(false);
    });

    it('should generate a unique ID and valid timestamps', () => {
        const category = createCategory({
            name: 'Development',
            color: '#3B82F6',
            icon: 'code',
        });

        expect(category.id).toEqual(expect.any(String));
        expect(category.id).toBeTruthy();

        expect(new Date(category.createdAt).toISOString()).toBe(category.createdAt);
        expect(new Date(category.updatedAt).toISOString()).toBe(category.updatedAt);

        expect(category.createdAt).toBe(category.updatedAt);
    });
});


describe('createDefaultCategories', () => {
    it('should create all predefined categories', () => {
        const categories = createDefaultCategories();

        expect(categories).toHaveLength(DEFAULT_CATEGORIES.length);
    });

    it('should mark all categories as default', () => {
        const categories = createDefaultCategories();

        categories.forEach(category => {
            expect(category.isDefault).toBe(true);
        });
    });

    it('should generate unique id for all categories', () => {
        const categories = createDefaultCategories();

        const categoryIds = categories.map((category) => category.id);

        expect(new Set(categoryIds).size).toBe(categories.length);
    });
});
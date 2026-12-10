import { describe, it, expect } from 'vitest';
import { createTask } from '../../src/models/task.js';

describe('createTask', () => {
    it('should create a task with default values', () => {
        const task = createTask({
            title: 'Learn Vitest',
        });

        expect(task.title).toBe('Learn Vitest');
        expect(task.description).toBe('');
        expect(task.categoryId).toBeNull();
        expect(task.priority).toBe('medium');
        expect(task.dueDate).toBeNull();
        expect(task.isCompleted).toBe(false);
    });

    it('should generate a unique ID and valid timestamps', () => {
        const task = createTask({
            title: 'Learn Vitest',
        });

        expect(task.id).toBeTruthy();
        expect(task.id).toEqual(expect.any(String));
        expect(typeof task.id).toBe('string');

        expect(new Date(task.createdAt).toISOString()).toBe(task.createdAt);
        expect(new Date(task.updatedAt).toISOString()).toBe(task.updatedAt);

        expect(task.createdAt).toBe(task.updatedAt);
    });

    it('should create a task with the provided values', () => {
        const task = createTask({
            title: 'Build TaskFlow',
            description: 'Implement task management',
            categoryId: 'category-123',
            priority: 'high',
            dueDate: '2026-12-15',
        });

        expect(task.title).toBe('Build TaskFlow');
        expect(task.description).toBe('Implement task management');
        expect(task.categoryId).toBe('category-123');
        expect(task.priority).toBe('high');
        expect(task.dueDate).toBe('2026-12-15');
    });

    it('should generate unique IDs for different tasks', () => {
        const task1 = createTask({ title: 'Task 1' });
        const task2 = createTask({ title: 'Task 2' });

        expect(task1.id).not.toBe(task2.id);
    });

    it('should generate timestamps for each task independently', () => {
        const task1 = createTask({ title: 'Task 1' });
        const task2 = createTask({ title: 'Task 2' });

        expect(task1.createdAt).toBeTruthy();
        expect(task2.createdAt).toBeTruthy();

        expect(task1.updatedAt).toBe(task1.createdAt);
        expect(task2.updatedAt).toBe(task2.createdAt);
    });
});

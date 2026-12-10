export const TASK_PRIORITIES = ['low', 'medium', 'high'];

export function createTask({
    title,
    description = '',
    categoryId = null,
    priority = 'medium',
    dueDate = null,
}) {
    const now = new Date().toISOString();

    return {
        id: crypto.randomUUID(),
        title,
        description,
        categoryId,
        priority,
        dueDate,
        isCompleted: false,
        createdAt: now,
        updatedAt: now,
    };
}

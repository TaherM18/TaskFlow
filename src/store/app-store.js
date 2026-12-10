import * as storageService from '../services/storage-service.js';
import * as categoryModel from '../models/category.js';
import { createTask, TASK_PRIORITIES } from '../models/task.js';

let state = null;
const subscribers = [];

function initializeStore() {
    state = storageService.getStoreState();

    if (state.categories.length === 0) {
        state.categories = categoryModel.createDefaultCategories();
        persistState();
    }
}

initializeStore();

export function subscribe(callback) {
    subscribers.push(callback);

    return function unsubscribe() {
        const index = subscribers.indexOf(callback);
        if (index !== -1) {
            subscribers.splice(index, 1);
        }
    };
}

function notify() {
    subscribers.forEach((callback) => callback());
}

function persistState() {
    storageService.setStoreState(state);
}

export function getState() {
    return state;
}

export function addCategory({ name, color, icon }) {
    if (name == undefined || name == null || name.trim() == '') {
        throw new Error('name is required');
    }

    const normalizedName = name.trim().toLowerCase();

    const isDuplicateName = state.categories.some(
        (category) => category.name.toLowerCase() === normalizedName,
    );
    if (isDuplicateName) {
        throw new Error('Category name already exists');
    }
    const newCategory = categoryModel.createCategory({ name: name.trim(), color, icon });
    state.categories.push(newCategory);

    persistState();

    notify();

    return newCategory;
}

export function updateCategory(categoryId, updates) {
    const categoryIndex = state.categories.findIndex((category) => category.id === categoryId);

    if (categoryIndex === -1) {
        throw new Error('Category does not exist');
    }

    const existingCategory = state.categories[categoryIndex];

    // Validate updates and duplicate name.
    if (updates.name != undefined) {
        if (updates.name == null || updates.name.trim() == '') {
            throw new Error('name cannot be empty');
        }
        const normalizedName = updates.name.trim().toLowerCase();
        if (
            state.categories.some(
                (category) =>
                    category.id !== categoryId && category.name.toLowerCase() == normalizedName,
            )
        ) {
            throw new Error('A category with this name already exists');
        }
    }

    // Create updated category using object spread.
    const updatedCategory = {
        ...existingCategory,
        name: updates.name !== undefined ? updates.name.trim() : existingCategory.name,
        color: updates.color !== undefined ? updates.color : existingCategory.color,
        icon: updates.icon !== undefined ? updates.icon : existingCategory.icon,
        updatedAt: new Date().toISOString(),
    };

    // Replace existing category in state.
    state.categories[categoryIndex] = updatedCategory;

    persistState();
    notify();

    return updatedCategory;
}

export function deleteCategory(categoryId) {
    const category = state.categories.find((category) => category.id === categoryId);

    if (!category) {
        throw new Error('Category does not exist');
    }

    if (category.isDefault) {
        throw new Error('Default categories cannot be deleted');
    }

    state.categories = state.categories.filter((category) => category.id !== categoryId);

    state.tasks = state.tasks.map((task) =>
        task.categoryId === categoryId
            ? {
                  ...task,
                  categoryId: null,
                  updatedAt: new Date().toISOString(),
              }
            : task,
    );

    persistState();
    notify();
}

export function addTask({
    title,
    description = '',
    categoryId = null,
    priority = 'medium',
    dueDate = null,
}) {
    if (title == undefined || title == null || title.trim() == '') {
        throw new Error('title is required');
    }
    if (!TASK_PRIORITIES.includes(priority)) {
        throw new Error('invalid task priority');
    }
    if (categoryId != undefined && categoryId != null) {
        const isCategoryExist = state.categories.some((category) => category.id === categoryId);
        if (!isCategoryExist) {
            throw new Error('No such category exists');
        }
    }
    if (description != undefined && description != '') {
        description = description.trim();
    }

    const newTask = createTask({
        title: title.trim(),
        description,
        categoryId,
        priority,
        dueDate,
    });

    state.tasks.push(newTask);

    persistState();
    notify();

    return newTask;
}

export function updateTask(taskId, updates) {
    const taskIndex = state.tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        throw new Error('Task does not exist');
    }
    const existingTask = state.tasks[taskIndex];

    if (updates.categoryId != undefined && updates.categoryId != null) {
        const isCategoryExist = state.categories.some(
            (category) => category.id === updates.categoryId,
        );
        if (!isCategoryExist) {
            throw new Error('No such category exists');
        }
    }
    if (updates.title !== undefined) {
        if (updates.title === null || updates.title.trim() === '') {
            throw new Error('task title cannot be empty');
        }
    }
    if (updates.priority !== undefined && !TASK_PRIORITIES.includes(updates.priority)) {
        throw new Error('Invalid task priority');
    }

    const updatedTask = {
        ...existingTask,
        title: updates.title !== undefined ? updates.title.trim() : existingTask.title,
        description:
            updates.description !== undefined
                ? updates.description.trim()
                : existingTask.description,
        priority: updates.priority !== undefined ? updates.priority : existingTask.priority,
        categoryId: updates.categoryId !== undefined ? updates.categoryId : existingTask.categoryId,
        dueDate: updates.dueDate !== undefined ? updates.dueDate : existingTask.dueDate,
        isCompleted:
            updates.isCompleted !== undefined ? updates.isCompleted : existingTask.isCompleted,
        updatedAt: new Date().toISOString(),
    };

    state.tasks[taskIndex] = updatedTask;

    persistState();
    notify();

    return updatedTask;
}

export function deleteTask(taskId) {
    const existingTask = state.tasks.find((task) => task.id === taskId);
    if (!existingTask) {
        throw new Error('Task does not exist');
    }

    state.tasks = state.tasks.filter((task) => task.id !== taskId);

    persistState();
    notify();
}

export function toggleTaskCompletion(taskId) {
    const taskIndex = state.tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        throw new Error('Task does not exist');
    }
    const existingTask = state.tasks[taskIndex];

    const updatedTask = {
        ...existingTask,
        isCompleted: !existingTask.isCompleted,
        updatedAt: new Date().toISOString(),
    };

    state.tasks[taskIndex] = updatedTask;

    persistState();
    notify();

    return updatedTask;
}

import {create} from "zustand";
import {tasksApi} from "@/shared/api/tasksApi.js";

export const useStoreTasks = create((set, get) => ({
    tasks: [
        // {
        //     id: 1,
        //     title: 'Complete project documentation',
        //     completed: false,
        //     createdAt: new Date().toString(),
        // },
        // {
        //     id: 2,
        //     title: 'Implement user authentication',
        //     completed: true,
        //     createdAt: new Date().toString(),
        // },
        // {
        //     id: 3,
        //     title: 'Design new UI components',
        //     completed: false,
        //     createdAt: new Date().toString(),
        // },
    ],
    setTasks: (tasks) => set({tasks}),
    newTodoTitle: '',
    setNewTodoTitle: (title) => set(() => {
        const clearValue = title.trim()

        if (!clearValue.length) {
            return {
                hasError: true,
                newTodoTitle: title
            }
        }

        return {
            newTodoTitle: title,
            hasError: false
        }
    }),
    searchQuery: '',
    setSearchQuery: (searchQuery) => set(() => ({
        searchQuery
    })),
    hasError: false,
    createTask: async (title) => {
        const clearValue = title.trim()

        if (!clearValue.length) {
            set({hasError: true})

            return
        }

        const newTask = {
            id: typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : new Date().toString(),
            title: clearValue,
            completed: false,
            createdAt: new Date().toISOString()
        }

        const data = await tasksApi.createTask(newTask)

        if (data) {
            set((state) => ({
                tasks: [...state.tasks, data],
                newTodoTitle: '',
                hasError: false
            }))
        }
    },
    toggleTask: async (taskId, isCompleted) => {
        set((state) => ({
            tasks: state.tasks.map((task) => task.id === taskId ? {
                ...task,
                completed: !isCompleted
            } : task)
        }))

        const newCompleted = !isCompleted;

        try {
            await tasksApi.toggle(taskId, newCompleted)
        } catch {
            set((state) => ({
                tasks: state.tasks.map((task) => task.id === taskId ? {
                    ...task,
                    completed: isCompleted
                } : task),
                hasError: true
            }))
        }
    },
    deleteTaskById: async (taskId) => {
        const prevState = get().tasks

        if (!prevState.length) return

        set((state) => ({
            tasks: state.tasks.filter(({id}) => id !== taskId)
        }))

        try {
            await tasksApi.delete(taskId)
        } catch {
            set(() => ({
                tasks: prevState,
                hasError: true
            }))
        }
    },
    deleteAllTasks: async () => {
        const prevState = get().tasks

        if (!prevState.length) {
            return
        }

        set(() => ({tasks: []}))

        try {
            await tasksApi.deleteAll(prevState.map((task) => task.id))
        } catch {
            set(() => ({
                tasks: prevState,
                hasError: true
            }))
        }
    }
}))

const BASE_URL = 'http://localhost:3002'

const headers = {
    "Content-Type": 'application/json',
}

const handleResponse = (res) => {
    if (!res.ok) throw new Error('Request failed')

    return res.json()
}

export const tasksApi = {
    getAllTasks: async () => {
        const data = await fetch(`${BASE_URL}/tasks`)

        return handleResponse(data)
    },
    createTask: async (task) => {
        const data = await fetch(`${BASE_URL}/tasks`, {
            method: 'POST',
            headers,
            body: JSON.stringify(task)
        })

        return handleResponse(data)
    },
    toggle: async (taskId, isCompleted) => {
        const data = await fetch(`${BASE_URL}/tasks/${taskId}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({completed: isCompleted})
        })

        return handleResponse(data)
    },
    delete: async (taskId) => {
        const data = await fetch(`${BASE_URL}/tasks/${taskId}`, {
            method: "DELETE",
            headers
        })

        return handleResponse(data)
    },
    deleteAll: async (taskIds) => {
        const results = await Promise.allSettled(
            taskIds.map(async (taskId) => {
                const response = await fetch(`${BASE_URL}/tasks/${taskId}`, {
                    method: "DELETE",
                    headers
                })

                if (!response.ok) {
                    throw new Error(`Failed to delete task ${taskId}`)
                }

                return response
            })
        )

        const failedRequest = results.find((result) => result.status === "rejected")

        if (failedRequest) {
            throw new Error('Failed to delete all tasks')
        }

        return true
    }
}

import {useStoreTasks} from "@/shared/model/taskStore.js";
import {useEffect, useState} from "react";
import {tasksApi} from "@/shared/api/tasksApi.js";

export const useTasks = () => {
    const [isLoading, setIsLoading] = useState(false)
    const setTasks = useStoreTasks(state => state.setTasks)

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true)

            try {
                const data = await tasksApi.getAllTasks()
                if (Array.isArray(data)) {
                    setTasks(data)
                }
            } catch (e) {
                console.log(e.message)
            } finally {
                setIsLoading(false)
            }
        }

        void loadData()
    }, [setTasks])

    return {
        isLoading
    }
}
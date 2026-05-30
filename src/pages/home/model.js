import {useStoreTasks} from "@/shared/model/taskStore.js";
import {useMemo} from "react";

export const useFilteredTasks = () => {
    const tasks = useStoreTasks(state => state.tasks)
    const searchQuery = useStoreTasks(state => state.searchQuery)
    const filteredTasks = useMemo(() => {
        return tasks.filter(({title}) => title.trim().toLowerCase().includes(searchQuery.trim().toLowerCase()))
    }, [tasks, searchQuery])

    return {
        tasks: filteredTasks
    }
}
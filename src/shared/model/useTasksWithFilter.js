import {useTasks} from "@/shared/model/useTasks.js";
import {useFilteredTasks} from "@/pages/home/model.js";

export const useTasksWithFilter = () => {
    const {isLoading} = useTasks()
    const {tasks} = useFilteredTasks()

    return {
        isLoading,
        tasks
    }
}
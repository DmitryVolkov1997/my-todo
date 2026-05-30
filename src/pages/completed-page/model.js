import {useMemo} from "react";
import {useTasksWithFilter} from "@/shared/model/useTasksWithFilter.js";

export const useCompletedTasks = () => {
    const {
        isLoading,
        tasks
    } = useTasksWithFilter()

    const completedTasks = useMemo(() => {
        return tasks.filter(({completed}) => completed)
    }, [tasks])

    return {
        isLoading,
        tasks: completedTasks
    }
}
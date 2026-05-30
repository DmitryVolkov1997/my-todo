import {useTasksWithFilter} from "@/shared/model/useTasksWithFilter.js";
import {getCurrentDate} from "@/shared/lib/formatDate.js";
import {useMemo} from "react";
import {isSameDay} from "@/shared/lib/isSameDay.js";

export const useTodayTasks = () => {
    const {tasks, isLoading} = useTasksWithFilter()

    const currentDate = getCurrentDate()

    const todayTasks = useMemo(() => {
        return tasks.filter(({createdAt}) => isSameDay(currentDate, createdAt))
    }, [tasks, currentDate])

    return {
        tasks: todayTasks,
        isLoading
    }
}
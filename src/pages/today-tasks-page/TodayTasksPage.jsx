import {useTodayTasks} from "@/pages/today-tasks-page/model.js";
import PageHeader from "@/shared/ui/page-header/PageHeader.jsx";
import TaskStats from "@/features/task/task-stats/ui/TaskStats.jsx";
import TaskList from "@/features/task/task-list/ui/TaskList.jsx";
import Layout from "@/app/layout/Layout.jsx";

const TodayTasksPage = () => {
    const {tasks, isLoading} = useTodayTasks()
    console.log(tasks)

    return (
        <Layout>
            <PageHeader/>
            <TaskStats/>
            <TaskList tasks={tasks} isLoading={isLoading}/>
        </Layout>
    );
};

export default TodayTasksPage;
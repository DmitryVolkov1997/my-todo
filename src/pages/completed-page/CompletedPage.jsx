import Layout from "@/app/layout/Layout.jsx";
import PageHeader from "@/shared/ui/page-header/PageHeader.jsx";
import TaskStats from "@/features/task/task-stats/ui/TaskStats.jsx";
import TaskList from "@/features/task/task-list/ui/TaskList.jsx";
import {useCompletedTasks} from "@/pages/completed-page/model.js";

const CompletedPage = () => {
    const {tasks, isLoading} = useCompletedTasks()

    return (
        <Layout>
            <PageHeader/>
            <TaskStats/>
            <TaskList tasks={tasks} isLoading={isLoading}/>
        </Layout>
    );
};

export default CompletedPage;
import Layout from "@/app/layout/Layout.jsx";
import PageHeader from "@/shared/ui/page-header/PageHeader.jsx";
import TaskCreateForm from "@/features/task/create/ui/TaskCreateForm.jsx";
import TaskList from "@/features/task/task-list/ui/TaskList.jsx";
import TaskStats from "@/features/task/task-stats/ui/TaskStats.jsx";


const HomePage = () => {

    return (
        <Layout>
            <PageHeader/>
            <TaskCreateForm/>
            <TaskStats/>
            <TaskList/>
        </Layout>
    );
};

export default HomePage;


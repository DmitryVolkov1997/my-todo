import styles from "./PageHeader.module.scss"
import Heading from "@/shared/ui/heading/Heading.jsx";
import TaskSearch from "@/features/task/search/ui/TaskSearch.jsx";

const PageHeader = () => {
    return (
        <div className={styles.top}>
            <Heading tag='h1'>
                To-Do List
            </Heading>

            <TaskSearch/>
        </div>
    );
};

export default PageHeader;
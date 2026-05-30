import styles from './TaskSearch.module.scss'
import InputField from "@/shared/ui/input-field/InputField.jsx";
import {IoSearchOutline} from "react-icons/io5";
import {useStoreTasks} from "@/shared/model/taskStore.js";

const TaskSearch = () => {
    const searchQuery = useStoreTasks(state => state.searchQuery)
    const setSearchQuery = useStoreTasks(state => state.setSearchQuery)

    return (
        <label className={styles.label}>
            <IoSearchOutline className={styles.iconSearch} size={24}/>

            <InputField
                className={styles.input}
                type='search'
                placeholder='Search tasks...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </label>
    );
};

export default TaskSearch;
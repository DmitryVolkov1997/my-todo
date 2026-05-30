import styles from './TaskList.module.scss'
import Checkbox from "@/features/task/checkbox/ui/Checkbox.jsx";
import {useStoreTasks} from "@/shared/model/taskStore.js";
import ConfirmDialog from "@/shared/ui/modal/ConfirmDialog.jsx";
import DeleteTaskConfirmation from "@/features/task/delete-task-confirmation/ui/DeleteTaskConfirmation.jsx";
import {RiDeleteBin6Line} from "react-icons/ri";
import {getCurrentDate} from "@/shared/lib/formatDate.js";
import {useConfirmDeletion} from "@/shared/ui/modal/useConfirmDeletion.js";
import {useEscapeKey} from "@/shared/model/useEscapeKey.js";
import Spinner from "@/shared/ui/spinner/Spinner.jsx";
import {useTasksWithFilter} from "@/shared/model/useTasksWithFilter.js";

const TaskList = ({tasks: tasksProp, isLoading: isLoadingProp}) => {
    const toggleTask = useStoreTasks(state => state.toggleTask)
    const deleteTaskById = useStoreTasks(state => state.deleteTaskById)
    const {isOpen, open, close, confirm} = useConfirmDeletion(deleteTaskById)
    useEscapeKey(close)
    const {isLoading: hookLoading, tasks: hookTasks} = useTasksWithFilter()

    const isLoading = isLoadingProp ?? hookLoading
    const tasks = tasksProp ?? hookTasks

    if (isLoading) {
        return <Spinner/>
    }

    return (
        <ul className={styles.list}>
            {
                isOpen && (
                    <ConfirmDialog onClose={close} onConfirm={confirm}>
                        <DeleteTaskConfirmation/>
                    </ConfirmDialog>
                )
            }

            {tasks.map((task) => (
                <li key={task.id} className={styles.item}>
                    <Checkbox
                        task={task}
                        onChange={() => toggleTask(task.id, task.completed)}
                    />

                    <div className={styles.control}>
                        <span className={styles.createdAt}>{getCurrentDate(task.createdAt)}</span>

                        <button className={styles.delete} type='button' onClick={() => open(task.id)}>
                            <RiDeleteBin6Line className={styles.deleteIcon} size={21}/>
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
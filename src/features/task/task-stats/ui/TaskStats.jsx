import styles from "./TaskStats.module.scss"
import {useStoreTasks} from "@/shared/model/taskStore.js";
import {useMemo} from "react";
import ConfirmDialog from "@/shared/ui/modal/ConfirmDialog.jsx";
import DeleteTaskConfirmation from "@/features/task/delete-task-confirmation/ui/DeleteTaskConfirmation.jsx";
import {useConfirmDeletion} from "@/shared/ui/modal/useConfirmDeletion.js";
import {useEscapeKey} from "@/shared/model/useEscapeKey.js";

const TaskStats = () => {
    const tasks = useStoreTasks(state => state.tasks)
    const deleteAllTasks = useStoreTasks(state => state.deleteAllTasks)
    const {open, isOpen, confirm, close} = useConfirmDeletion(deleteAllTasks)
    useEscapeKey(close)

    const totalComplete = useMemo(() => {
        return tasks.filter(({completed}) => completed).length
    }, [tasks])

    if (!tasks.length) return

    return (
        <div className={styles.row}>
            {
                isOpen && (
                    <ConfirmDialog onConfirm={confirm} onClose={close}>
                        <DeleteTaskConfirmation/>
                    </ConfirmDialog>
                )
            }

            <div className={styles.total}>Total Complete Tasks: {totalComplete}/{tasks.length}</div>
            <button className={styles.delete} onClick={open}>Delete All</button>
        </div>
    );
};

export default TaskStats;
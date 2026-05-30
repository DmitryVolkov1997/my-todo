import styles from './TaskCreateForm.module.scss'
import InputField from "@/shared/ui/input-field/InputField.jsx";
import {FaPlus} from "react-icons/fa6";
import {useStoreTasks} from "@/shared/model/taskStore.js";
import cn from 'clsx'

const TaskCreateForm = () => {
    const createTask = useStoreTasks((state) => state.createTask);
    const newTodoTitle = useStoreTasks((state) => state.newTodoTitle);
    const setNewTodoTitle = useStoreTasks((state) => state.setNewTodoTitle);
    const hasError = useStoreTasks(state => state.hasError)


    const handleSubmit = async (e) => {
        e.preventDefault()

        await createTask(newTodoTitle)
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
                {hasError ? <span className={styles.errorText}>The task can not be empty</span> : ''}
                <InputField className={cn(styles.input, {
                    [styles.error]: hasError
                })} placeholder='Add a new task...' value={newTodoTitle}
                            onChange={(e) => setNewTodoTitle(e.target.value)}
                />
                <button className={cn(styles.addButton, {
                    [styles.disabled]: hasError
                })} type='submit'>
                    <FaPlus/>
                </button>
            </div>
        </form>
    );
};

export default TaskCreateForm;
import styles from './Checkbox.module.scss'
import cn from 'clsx'

const Checkbox = ({task, className, onChange, ...rest}) => {
    return (
        <label className={cn(styles.label, className)}>
            <div className={styles.row}>
                <input
                    className={styles.input}
                    type="checkbox"
                    checked={task.completed}
                    onChange={onChange}
                    {...rest}
                />

                <span className={styles.customCheckbox}></span>

                <span>{task.title}</span>
            </div>
        </label>
    )
};

export default Checkbox;

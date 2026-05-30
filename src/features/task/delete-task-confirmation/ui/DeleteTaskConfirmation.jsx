import styles from './DeleteTaskConfirmation.module.scss'
import {RiDeleteBin6Line} from "react-icons/ri";

const DeleteTaskConfirmation = () => {
    return (
        <div className={styles.content}>
            <div className={styles.top}>
                <div className={styles.iconWrap}>
                    <RiDeleteBin6Line className={styles.icon} size={40}/>
                </div>
                <div className={styles.question}>Удалить задачу?</div>
            </div>

            <p className={styles.text}>
                Вы уверены, что хотите удалить задачу?

                <br/>
                Это действительно нельзя отменить
            </p>
        </div>
    );
};

export default DeleteTaskConfirmation;
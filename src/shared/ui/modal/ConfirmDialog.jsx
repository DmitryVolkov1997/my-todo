import styles from './ConfirmDialog.module.scss'
import cn from 'clsx'
import {IoCloseSharp} from "react-icons/io5";
import {useOutsideClick} from "@/shared/model/useOutsideClick.js";

const ConfirmDialog = ({children, onClose, onConfirm}) => {
    const ref = useOutsideClick(onClose)

    return (
        <div className={styles.backdrop}>
            <div ref={ref} className={styles.modal}>
                <IoCloseSharp className={styles.closeIcon} size={40} onClick={onClose}/>

                {children}

                <div className={styles.actions}>
                    <button className={cn(styles.button, styles.cancel)} onClick={onClose}>Отмена
                    </button>
                    <button className={cn(styles.button, styles.delete)} onClick={onConfirm}>Да</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmDialog;
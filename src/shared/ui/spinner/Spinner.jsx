import styles from './Spinner.module.scss'

const Spinner = () => {
    return (
        <div className={styles.spinnerWrap} role="status" aria-label="Loading">
            <div className={styles.spinner}/>
        </div>
    );
};

export default Spinner;
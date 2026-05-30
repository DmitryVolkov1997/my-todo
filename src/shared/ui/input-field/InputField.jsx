import styles from './InputField.module.scss'
import cn from 'clsx'

const InputField = ({type = 'text', placeholder = '', value = '', className, onChange, ...rest}) => {
    return (
        <input
            className={cn(styles.input, className)}
            placeholder={placeholder}
            value={value}
            type={type}
            onChange={onChange}
            {...rest}
        />
    );
};

export default InputField;
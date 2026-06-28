import styles from './Button.module.scss'

const Button = (props) => {
    const {
        className = '',
        type = "button",
        children,
        isDisable,
        onClick,
    } = props 
    
    return (
        <button
            className={`${styles.button} ${className}`}
            type={type}
            disabled={isDisable}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default Button

// children в React — это <>вложенное между открывающим и закрывающим тегами компонента</>
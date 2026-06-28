import style from './Field.module.scss'

const Field = (props) => {
  const {
    className = '',
    id,
    label,
    type = 'text',
    value,
    onInput,
    error,
    ref,
  } = props

    return (
    <div className={`${style.field} ${className}`}>
          <label
            className={style.label}
            htmlFor={id}
          >
            {label}
          </label>
          <input
            className={`${style.input}${error ? style.isInvalid : ''}`}
            id={id}
            placeholder=" "
            autoComplete="off"
            type={type}
            value={value}
            onInput={onInput}
            ref={ref}
          />
          {error && (
            <sapn className={style.error} title={error}>{error}</sapn>
          )}
        </div>
    )
}

export default Field
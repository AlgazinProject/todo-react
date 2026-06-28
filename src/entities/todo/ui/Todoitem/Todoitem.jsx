import { memo, useContext } from "react"
import { TasksContext } from "../../model/TasksContext"
import RouterLink from "@/shared/ui/RouterLink"
import style from './TodoItem.module.scss'
import { highlightCaseInsensitive } from "../../../../shared/utils/highlight"


const TodoItem = (props) => {

  const {
    className = '',
    id,
    title,
    isDone,
  } = props

  const {
    firstIncompleteTaskRef,
    firstIncompleteTaskId,
    deleteTask,
    toggleTaskComplete,
    disappeatingTaskId,
    appeatingTaskId,
    searchQuery,
  } = useContext(TasksContext)

  const highlightedTitle = highlightCaseInsensitive(title, searchQuery)



  return (
    // {`todo__item ${className}`} className в скобках для передачи дполонительного класса
    <li className={`
      ${style.todoItem} 
      ${className} 
      ${disappeatingTaskId === id ? style.isDisappearing : ''}
      ${appeatingTaskId === id ? style.isAppearing : ''}
      `}
      ref={id === firstIncompleteTaskId ? firstIncompleteTaskRef : null}
    >
      <input
        className={style.checkbox}
        id={id}
        type="checkbox"
        checked={isDone}
        onChange={({ target }) => toggleTaskComplete(id, target.checked)}
      />
      <label
        className={`${style.label} visually-hidden`}
        htmlFor={id}
      >
        {title}
      </label>
      
      <RouterLink to={`tasks/${id}`} aria-label="Task detail page">
        <span dangerouslySetInnerHTML={{ __html: highlightedTitle }} />
      </RouterLink>

      <button
        className={style.deleteButton}
        aria-label="Delete"
        title="Delete"
        onClick={() => deleteTask(id)}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M15 5L5 15M5 5L15 15"
            stroke="#757575"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </li>
  )
}

export default memo(TodoItem)
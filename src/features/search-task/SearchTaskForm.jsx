import Field from "@/shared/ui/Field"
import { useContext } from "react"
import { TasksContext } from "@/entities/todo"

const SearchTaskForm = (props) => {
  const {style} = props

  const {
    searchQuery,
    setSearchQuery,
  } = useContext(TasksContext)


  return (
    <form className={style.form}
      onSubmit={(event) => event.preventDefault()}
    >
      <Field
        className={style.field}
        label="Search task"
        id="search-task"
        type="search"
        value={searchQuery}
        onInput={(event) => setSearchQuery(event.target.value)}
      />
    </form>
  )
}

export default SearchTaskForm

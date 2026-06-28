import {useContext } from "react"
import AddTaskFrom from "@/features/add-task"
import SearchTaskForm from "@/features/search-task/SearchTaskForm"
import TodoInfo from "@/features/stats/TodoInfo"
import {TodoList} from "@/entities/todo"
import Button from "@/shared/ui/Button"
import { TasksContext } from "@/entities/todo"
import style from './Todo.module.scss'

const Todo = () => {
    
    const {firstIncompleteTaskRef} = useContext(TasksContext)

    return (
        <div className={style.todo}>
            <h1 className={style.title}>To Do List</h1>
            <AddTaskFrom  style={style}/>
            <SearchTaskForm style={style}/>
            <TodoInfo style={style}/>
            <Button onClick={() => firstIncompleteTaskRef.current?.scrollIntoView({ behavior: 'smooth' })}
            >
                Show first incomplete task
            </Button>
            <TodoList style={style}/>
        </div>
    )
}

export default Todo
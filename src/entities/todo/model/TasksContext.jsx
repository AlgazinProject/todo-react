import { createContext, useMemo } from "react";
import useTasks from "../model/useTasks";
import useIncompleteTaskScroll from "../model/useIncompleteTaskScroll";

export const TasksContext = createContext({});

// Исправлено: TasksProvider вместо TasksProveder
export const TasksProvider = (props) => {
    const { children } = props;

    // ИСПРАВЛЕНО 🌟: добавили скобки (), чтобы вызвать хук
    const {
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappeatingTaskId,
        appeatingTaskId,
    } = useTasks();

    const { firstIncompleteTaskRef, firstIncompleteTaskId, } = useIncompleteTaskScroll(tasks)

    const value = useMemo(() => ({
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappeatingTaskId,
        appeatingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId,
    }), [
        tasks,
        filteredTasks,
        deleteTask,
        deleteAllTasks,
        toggleTaskComplete,
        searchQuery,
        setSearchQuery,
        newTaskInputRef,
        addTask,
        disappeatingTaskId,
        appeatingTaskId,
        firstIncompleteTaskRef,
        firstIncompleteTaskId,
    ])

    return (
        <TasksContext.Provider value={value}>
            {children}
        </TasksContext.Provider>
    );
};
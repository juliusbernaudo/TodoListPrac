import { useState } from 'react'
import './App.css'
import { FilterType, Status, type Todo } from './appUtils';

function App() {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [singleTodoText, setSingleTodoText] = useState<string>("");
  const [filterTodo, setFilterTodo] = useState<FilterType>(FilterType.ALL);

  const handleText = (e: any) => {
    if (e.target?.value) {
      setSingleTodoText(e.target?.value)
    }
  }
  
  const handleAdd = (e: any) => {
    if (singleTodoText) {
      const todoToAdd: Todo = {
        id: todoList.length,
        text: singleTodoText,
        status: Status.INCOMPLETE
      }
      setTodoList([...todoList, todoToAdd])
      setSingleTodoText("");
    }
  }

  const handleFilter = (filterType: FilterType, e: any) => {
      setFilterTodo(filterType)    
  }
  
  const checkStatus = (todoStatus: Status) => {
    return todoStatus === Status.COMPLETE;
  }

  const handleCheckbox = (todo: Todo, e: any) => {
    const copyArray = [...todoList]
    if (todo.status === Status.INCOMPLETE) {
      copyArray[todo.id].status = Status.COMPLETE
    } else {
      copyArray[todo.id].status = Status.INCOMPLETE
    }
    setTodoList(copyArray);
  }

  const displayList = (todo: Todo) => {
    return (
      <div>
        <input type='checkbox' value={todo?.status} checked={checkStatus(todo?.status)} onClick={(e) => handleCheckbox(todo, e)}/>
        <text>{todo?.text}</text>
      </div>
    )
  }

  const filteredList = filterTodo !== FilterType.ALL ? todoList.filter((todo) => todo.status.toString() === filterTodo.toString()) : todoList;

  return (
    <>
      <div>
        <h1> My Todo List</h1>
        <input onChange={handleText} value={singleTodoText}></input>
        <button onClick={handleAdd}>Add Todo</button>
      </div>
      <div>
        <h3>Filter</h3>
        <button onClick={(e) => handleFilter(FilterType.ALL, e)}>All</button>
        <button onClick={(e) => handleFilter(FilterType.COMPLETE, e)}>Complete</button>
        <button onClick={(e) => handleFilter(FilterType.INCOMPLETE, e)}>Incomplete</button>
      </div>
      <ul>
        {filteredList.map((todo => <li>{displayList(todo)}</li>))}
      </ul>
    </>
  )
}

export default App

import './App.css'

import AddTodo from './components/AddTodo/AddTodo'
import DesktopNavbar from './components/DesktopNavbar/DesktopNavbar'
import StopWatchComp from './components/StopWatchComp/StopWatchComp'
import TodoList from './components/TodoList/TodoList'

function App() {


  return (
    <div className='appContainer'>
      <nav className='Navbar'>
        <DesktopNavbar />
      </nav>
      <section className='AddTodoAndStopWatchComp'>
        <div className='AddtodoComp'>
          <AddTodo/>
        </div>
        <div className='StopwatchComp'>
          <StopWatchComp/>
        </div>
      </section>
      <section className='TodoListSection'>
        <TodoList/>
      </section>
    </div>
  )
}

export default App

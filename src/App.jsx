import { Suspense, lazy } from 'react'
import './App.css'

import AddTodo from './components/AddTodo/AddTodo'
import DesktopNavbar from './components/DesktopNavbar/DesktopNavbar'
// import StopWatchComp from './components/StopWatchComp/StopWatchComp'
// import TodoList from './components/TodoList/TodoList'
// import MobileRestrictedView from './components/MobileRestrictedView/MobileRestrictedView'

const MobileRestrictedView = lazy(() => import('./components/MobileRestrictedView/MobileRestrictedView'))
const StopWatchComp = lazy(() => import('./components/StopWatchComp/StopWatchComp'))
const TodoList = lazy(() => import('./components/TodoList/TodoList'))

function App() {


  return (
    <>
      <div className='mobile-restriction-wrapper'>
        <Suspense fallback={null}>
          <MobileRestrictedView />
        </Suspense>
      </div>
      <div className='appContainer desktop-layout'>
        <nav className='Navbar'>
          <DesktopNavbar />
        </nav>
        <section className='AddTodoAndStopWatchComp'>
          <div className='AddtodoComp'>
            <AddTodo />
          </div>
          <div className='StopwatchComp'>
            <Suspense fallback={<div style={{ height: '300px' }} />}>
              <StopWatchComp />
            </Suspense>
          </div>
        </section>
        <section className='TodoListSection'>
          <Suspense fallback={<div style={{ height: '100px' }} />}>
            <TodoList />
          </Suspense>
        </section>
      </div>
    </>
  )
}

export default App

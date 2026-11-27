import AddTodo from './components/AddTodo'
import Todos from './components/Todos'
import { Provider } from 'react-redux'
import {store} from './app/store.js'




import './App.css'

function App() {


  return (
    <Provider store={store}>
    <div className='w-[70%] mx-auto my-20 '>
    <h1>Learn about redux toolkit</h1>

    <AddTodo/>
    <Todos/>
    </div>
    </Provider>
  )
}

export default App

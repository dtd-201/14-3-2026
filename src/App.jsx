import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import RegisterForm from './components/RegisterForm'
import SubmitForm from './components/SubmitForm'
import ListUser from './components/ListUser'

function App() {
  

  return (
   <BrowserRouter>
    {/* <RegisterForm/> */}
    <Routes>
      <Route path="/" element = {<SubmitForm/>}></Route>
      <Route path="/user" element = {<ListUser/>}></Route>
    </Routes>
    
   </BrowserRouter>
  )
}

export default App

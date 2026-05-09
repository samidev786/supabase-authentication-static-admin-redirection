import { useState } from 'react'
import './App.css'
import { supabase } from '../config/supabase-config';
import { Route,Routes } from 'react-router-dom';
import { Login } from './components/login';
import { Signup } from './components/signup';
import Dashboard from './components/dasboard';
function App() {
console.log(supabase)
  return (
    <Routes>
      <Route path='/' element={<Login />}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
      <Route path='/admin' element={<Dashboard/>}></Route>
    </Routes>
  )
}

export default App

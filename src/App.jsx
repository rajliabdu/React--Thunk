import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser, getUsers } from './slices/userSlice'

function App() {
  const dispatch =useDispatch()
    const {data,loading,error} =useSelector((state)=>state.users)
   useEffect (()=>{
       dispatch(getUsers())
   }, [])
  console.log(data);
  const handleDelete = (id)=>{
    dispatch(deleteUser(id))
  }
  
    return (

 
    <>
      
      <h1>User list</h1>
      {loading && <p>Loading...</p> }
      {error &&  <p>{error}</p>}
        {data.map((user)=>(
          <div key ={user.id}>
             <p>{user.name}</p>
              <p>{user.email}</p> 
              <hr />
              <button  onClick={()=>handleDelete(user.id)} >{loading ? 'deleting...' : 'delete'}</button>
          </div>
        ))}
    </>
  )
}

export default App

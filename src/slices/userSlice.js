import { createAsyncThunk,  createSlice } from "@reduxjs/toolkit";
import axios from "axios";


//GET
export const getUsers = createAsyncThunk(
"users/fetch", // first 1 parameter string that is meaningful ,here we fetch users data
async(_,{rejectWithValue})=>{//second call back 

    try{
     const res =  await axios.get('https://jsonplaceholder.typicode.com/users') 
     return res.data
    }catch(err){
return rejectWithValue({error : 'no users found'}) // error -key,value no error
    }
}
)
 //Delete 
 export const deleteUser = createAsyncThunk(
"users/delet", // first 1 parameter string that is meaningful here we fetch users data
async(id,{rejectWithValue})=>{//second call back 

    try{
      await axios.delete(`https://abcjsonplaceholder.typicode.com/users/${id}`) 
     return id
    }catch(err){
return rejectWithValue({error : 'no user found'}) // error -key,value no error
    }
}


)
const usersSlice = createSlice({
    name :"users",//name of slice
    initialState:{
        data:[],//empty array
        loading :false,//initialy
        error:null//initialy
    },
  reducers:{},//slice reducer(to update state)
  extraReducers:(builder)=>{ 
    //.addCase (actions ,(state,action.payload)=>{
    // here state is data ,loading,error
    //update state})     // thunk reducer
//get user
builder.addCase(getUsers.pending,(state)=>{
    state.loading=true
})//here first argement is action(pending,fulfilled,rejected)
.addCase(getUsers.fulfilled,(state,action)=>{
state.loading=false
state.data=action.payload
})
.addCase(getUsers.rejected,(state,action)=>{
state.error=action.payload.error
})
//delete user
builder.addCase(deleteUser.pending,(state)=>{
    state.loading=true})
    .addCase(deleteUser.fulfilled,(state,action)=>{
     state.loading=false
     state.data=state.data.filter((user)=> user.id !== action.payload)// filter((user)call back function 
})
.addCase(deleteUser.rejected,(state,action)=>{
      state.loading=false
    state.error=action.payload.error
})


  }
})
export default usersSlice.reducer;
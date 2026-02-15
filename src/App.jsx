import React, { useState } from 'react'
import { v4 as uuid } from 'uuid';

const App = () => {

  const [Users, setUsers] = useState([])
  const [button, setbutton] = useState("submit")

  const [userInfo, setUserInfo] = useState( {
    id : uuid(),
    name: "",
    Age: "",
    PhoneNo: "",
    Email: "",
    Password: ""
  })
         

  function addData(){
    setUsers( (curr)=> [...curr, userInfo ])
    setUserInfo({
      id : uuid(),
      name: "",
      Age: "",
      PhoneNo: "",
      Email: "",
      Password: ""
    })
    console.log("User sucessfully added")
  }


  function handleChange(e){
        const { name, value } = e.target
        setUserInfo( (curr) => (
          {
            ...curr,
            [name]:value
        })        
      )}

  function handleSubmit(e){
    e.preventDefault()
  }



  function deleteData(id){
      setUsers(
        (
          (curr) => curr.filter( (data) => data.id != id )
        )
      )

      console.log("user deleted successfully")
  }


  function editData(users){
      setUserInfo(users)
      setbutton("update")
  }

  function updateData(info){
    setUsers(
      (curr) => curr.map((item) => ( userInfo ))
    )

    console.log("user updated succeessfully")
    setUserInfo({
      id : uuid(),
      name: "",
      Age: "",
      PhoneNo: "",
      Email: "",
      Password: ""
    })
    setbutton("submit")
  }

  return (
    <div>
        <div className="navbar">
              <h1>React CRUD</h1>
        </div>

        <form onSubmit={handleSubmit}>
           <input type="text" placeholder="name" name="name" onChange={handleChange} value={userInfo.name}/>
           <input type="number" placeholder="Age" name="Age" onChange={handleChange} value={userInfo.Age}/>
           <input type="number" placeholder="PhoneNo" name="PhoneNo" onChange={handleChange} value={userInfo.PhoneNo}/>
           <input type="text" placeholder="Email" name="Email" onChange={handleChange} value={userInfo.Email}/>
           <input type="password" placeholder="Password" name="Password" onChange={handleChange} value={userInfo.Password}/>
           { 
            button === "submit" ?( <button type='submit' onClick={addData}> Submit</button>): 
            ( <button type='submit' onClick={ () => updateData(userInfo)}> Update</button>)
           }
        </form>

        <table>
           <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>PhoneNo</th>
                <th>Email</th>
                <th>password</th>
                <th>Action</th>
              </tr>
           </thead>
           <tbody>
             {
              Users.map( (user, index) =>{
                return <tr key={index}>
                    <td>{user.name}</td>
                    <td>{user.Age}</td>
                    <td>{user.PhoneNo}</td>
                    <td>{user.Email}</td>
                    <td>{user.Password}</td>
                    <td>
                        <button onClick={ ()=> editData(user)}> Edit</button>
                        <button onClick={ () => deleteData(user.id)}> Delete</button>
                    </td>
                </tr>
              } )
             }
                
           </tbody>
        </table>


    </div>
  )
}

export default App

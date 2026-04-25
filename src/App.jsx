import React, { useState } from 'react'
import Cards from './components/Cards';

const App = () => {

  const [userName, setuserName] = useState('');
  const [userImage, setuserImage] = useState('');
  const [userDesc, setuserDesc] = useState('');
  const [userRole, setuserRole] = useState('');

  const [allUsers, setallUsers] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    // console.log(userName, userImage, userDesc, userRole);

    const oldUsers = [...allUsers, { userName, userRole, userImage, userDesc }];
    // oldUsers.push({ userName, userRole, userImage, userDesc });
    // console.log(oldUsers);
    setallUsers(oldUsers);

    setuserName('');
    setuserImage('');
    setuserDesc('');
    setuserRole('');
  }

  const dltHandler = (idx) => {
    const copyUser = [...allUsers]

    copyUser.splice(idx, 1);

    setallUsers(copyUser);
  }

  return (
    <div>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='main-form'>

        <input
          value={userName}
          onChange={(e) => {
            setuserName(e.target.value);
          }}
          className="input-field"
          type="text"
          placeholder="Enter Your Name" 
          required/>

        <input
          value={userImage}
          onChange={(e) => {
            setuserImage(e.target.value);
          }}
          className="input-field"
          type="text"
          placeholder='Image-url' 
          required/>

        <input
          value={userDesc}
          onChange={(e) => {
            setuserDesc(e.target.value);
          }}
          className="input-field"
          type="text"
          placeholder='Role-Description' 
          required/>

        <input
          value={userRole}
          onChange={(e) => {
            setuserRole(e.target.value);
          }}
          className="input-field"
          type="text"
          placeholder='Role-Name' 
          required/>

        <button className="submit-button">Save user</button>

      </form>

      <div className='main-div'>
        {allUsers.map(function (elem, idx) {
          return <Cards key={idx} idx={idx} elem={elem} dltHandler={dltHandler} />
        })}
      </div>

    </div>
  )
}

export default App

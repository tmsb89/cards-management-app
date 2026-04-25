import React, { useState } from 'react'
import Cards from './components/Cards';

const App = () => {

  const [userName, setuserName] = useState('');
  const [userImage, setuserImage] = useState('');
  const [userDesc, setuserDesc] = useState('');
  const [userRole, setuserRole] = useState('');

  const localData = JSON.parse(localStorage.getItem('all-users')) || [];

  const [allUsers, setallUsers] = useState(localData);

  const submitHandler = (e) => {
    e.preventDefault();

    // console.log(userName, userImage, userDesc, userRole);

    const oldUsers = [...allUsers];
    oldUsers.push({ userName, userRole, userImage, userDesc });
    // console.log(oldUsers);
    setallUsers(oldUsers);
    localStorage.setItem('all-users', JSON.stringify(oldUsers));

    setuserName('');
    setuserImage('');
    setuserDesc('');
    setuserRole('');
  }

  const dltHandler = (idx) => {
    const copyUser = [...allUsers]

    copyUser.splice(idx, 1);

    setallUsers(copyUser);
    localStorage.setItem('all-users', JSON.stringify(copyUser));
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

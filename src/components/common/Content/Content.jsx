import { EditableText, InputGroup, Toaster } from '@blueprintjs/core';
import React from 'react'
import { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import Headerpart from '../../Homepage/Headerpart';
import { isAuthenticated } from '../../../services/Auth';
import { Navigate } from 'react-router-dom';

const AppToaster = Toaster.create();

const Content = () => {

  
    
    const [users, setUsers] = useState([]);
    const [newName, setNewName] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [newWebsite, setNewWebsite] = useState("");

    useEffect(() => {
        if(isAuthenticated()){
            fetch('https://jsonplaceholder.typicode.com/users')
            .then((response) => response.json())
            .then((json) => setUsers(json))
            
        }
       
    }, [])

    function addUser() {
        const name = newName.trim();
        const email = newEmail.trim();
        const website = newWebsite.trim();

        if (name && email && website) {
            fetch("https://jsonplaceholder.typicode.com/users",
                {
                    method: "POST",
                    body: JSON.stringify({
                        name, email, website
                    }),
                    headers: {
                        "Content-Type": "application/json; charset=UTF-8"
                    }
                }
            ).then((response) => response.json())
                .then(data => {
                    setUsers([...users, data]);
                    AppToaster.show({
                        message: "User added successfully",
                        intent: "success",
                        timeout: 3000
                    })
                    setNewName("");
                    setNewEmail("");
                    setNewWebsite("");
                })

        }
    }

    function onchangeHandler(id, key, value) {
        setUsers((users) => {
         return users.map(user => {
                return user.id === id ? { ...user, [key]: value } : user;

            })
        })
    }

    function updateUser(id) {
        const user = users.find((user) => user.id === id );
        fetch(`https://jsonplaceholder.typicode.com/users/10`,
            {
                method: "PUT",
                body: JSON.stringify(user),
                headers: {
                    "Content-Type": "application/json; charset=UTF-8"
                }
            }
        ).then((response) => response.json())
            .then(data => {
                AppToaster.show({
                    message: "User updated successfully",
                    intent: "success",
                    timeout: 3000
                })
             
            })
    }

    function deleteUser(id){
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`,
            {
                method: "DELETE"
           
            }
        ).then((response) => response.json())
            .then(data => {
                setUsers((users)=>{
                   return users.filter(user => user.id !== id)

                })
                AppToaster.show({
                    message: "User deleted successfully",
                    intent: "success",
                    timeout: 3000
                })
             
            })
    }
    if(!isAuthenticated()){
return <Navigate to="/login"/>
    }
    return (
        <div>
            <Headerpart/>
            <table>
                <thead>
                    <th>id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>website</th>
                    <th>action</th>
                </thead>
                <tbody>
                    {users.map(user =>
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td><EditableText onChange={value => onchangeHandler(user.id, 'email', value)} value={user.email} /></td>
                            <td><EditableText onChange={value => onchangeHandler(user.id, 'website', value)} value={user.website} /></td>
                            <td><Button className='bg-primary' onClick={() => updateUser(user.id)}>update</Button>
                            &nbsp;
                                <Button className='bg-danger' onClick={()=>deleteUser(user.id)}>Delete</Button>
                            </td>
                        </tr>
                    )}
                </tbody>
                <tfoot>
                    <tr>
                        <td></td>
                        <td><InputGroup
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            placeholder='Enter Name' />
                        </td>
                        <td><InputGroup
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                            placeholder='Enter Email' />
                        </td>
                        <td><InputGroup
                            value={newWebsite}
                            onChange={(e) => setNewWebsite(e.target.value)}
                            placeholder='Enter Website' />

                        </td>
                        <td>
                            <Button className='bg-success' onClick={addUser}>Add User</Button>
                        </td>
                    </tr>
                </tfoot>
            </table>
        </div>
    )
}

export default Content



// import { EditableText, InputGroup, Toaster } from '@blueprintjs/core';
// import React, { useState, useEffect } from 'react';
// import { Button } from 'react-bootstrap';
// import Headerpart from '../../Homepage/Headerpart';
// import { isAuthenticated } from '../../../services/Auth';
// import { Navigate } from 'react-router-dom';

// const AppToaster = Toaster.create(); // Initialize the Toaster

// const Content = () => {
//     const [users, setUsers] = useState([]);
//     const [newName, setNewName] = useState("");
//     const [newEmail, setNewEmail] = useState("");
//     const [newWebsite, setNewWebsite] = useState("");

//     useEffect(() => {
//         if (isAuthenticated()) {
//             fetch('https://jsonplaceholder.typicode.com/users')
//                 .then((response) => response.json())
//                 .then((json) => setUsers(json));
//         }
//     }, []);

//     function addUser() {
//         const name = newName.trim();
//         const email = newEmail.trim();
//         const website = newWebsite.trim();

//         if (name && email && website) {
//             fetch("https://jsonplaceholder.typicode.com/users", {
//                 method: "POST",
//                 body: JSON.stringify({ name, email, website }),
//                 headers: { "Content-Type": "application/json; charset=UTF-8" }
//             })
//             .then((response) => response.json())
//             .then(data => {
//                 setUsers([...users, data]);
//                 AppToaster.show({
//                     message: "User added successfully",
//                     intent: "success",
//                     timeout: 3000
//                 });
//                 setNewName("");
//                 setNewEmail("");
//                 setNewWebsite("");
//             });
//         }
//     }

//     function onchangeHandler(id, key, value) {
//         setUsers((users) =>
//             users.map(user => (user.id === id ? { ...user, [key]: value } : user))
//         );
//     }

//     function updateUser(id) {
//         const user = users.find(user => user.id === id);
//         fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { // Use dynamic id here
//             method: "PUT",
//             body: JSON.stringify(user),
//             headers: { "Content-Type": "application/json; charset=UTF-8" }
//         })
//         .then((response) => response.json())
//         .then(data => {
//             AppToaster.show({
//                 message: "User updated successfully",
//                 intent: "success",
//                 timeout: 3000
//             });
//         });
//     }

//     function deleteUser(id) {
//         fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
//             method: "DELETE"
//         })
//         .then(() => {
//             setUsers((users) => users.filter(user => user.id !== id));
//             AppToaster.show({
//                 message: "User deleted successfully",
//                 intent: "success",
//                 timeout: 3000
//             });
//         });
//     }

//     if (!isAuthenticated()) {
//         return <Navigate to="/login" />;
//     }

//     return (
//         <div>
//             <Headerpart />
//             <table>
//                 <thead>
//                     <tr>
//                         <th>id</th>
//                         <th>name</th>
//                         <th>email</th>
//                         <th>website</th>
//                         <th>action</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {users.map(user => (
//                         <tr key={user.id}>
//                             <td>{user.id}</td>
//                             <td>{user.name}</td>
//                             <td>
//                                 <EditableText
//                                     onChange={value => onchangeHandler(user.id, 'email', value)}
//                                     value={user.email}
//                                 />
//                             </td>
//                             <td>
//                                 <EditableText
//                                     onChange={value => onchangeHandler(user.id, 'website', value)}
//                                     value={user.website}
//                                 />
//                             </td>
//                             <td>
//                                 <Button className='bg-primary' onClick={() => updateUser(user.id)}>Update</Button>
//                                 &nbsp;
//                                 <Button className='bg-danger' onClick={() => deleteUser(user.id)}>Delete</Button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//                 <tfoot>
//                     <tr>
//                         <td></td>
//                         <td>
//                             <InputGroup
//                                 value={newName}
//                                 onChange={(e) => setNewName(e.target.value)}
//                                 placeholder='Enter Name'
//                             />
//                         </td>
//                         <td>
//                             <InputGroup
//                                 value={newEmail}
//                                 onChange={(e) => setNewEmail(e.target.value)}
//                                 placeholder='Enter Email'
//                             />
//                         </td>
//                         <td>
//                             <InputGroup
//                                 value={newWebsite}
//                                 onChange={(e) => setNewWebsite(e.target.value)}
//                                 placeholder='Enter Website'
//                             />
//                         </td>
//                         <td>
//                             <Button className='bg-success' onClick={addUser}>Add User</Button>
//                         </td>
//                     </tr>
//                 </tfoot>
//             </table>
//         </div>
//     );
// };

// export default Content;

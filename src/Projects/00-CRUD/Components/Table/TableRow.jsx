import React, { useState } from 'react'

const TableRow = ({
  userData={},
  mode='view',
  saveHandler,
  editHandler,
  updateHandler,
  deleteHandler  ,
  cancelHandler,
  disabledActions,
}) => {
  const [user, setUser] = useState(userData);

  const onInputChange = (e) =>{
    setUser({...user, [e.target.name]: e.target.value})
  }

  const onSaveUpdate = () =>{
    if(mode === 'edit'){
      updateHandler({...user});
    }else{
      saveHandler(user);
    }
    // setUser({})
  }

  return <>
  <tr>
    {
      mode === 'view' ? (<>
        
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.age}</td>
            <td>
              <button className="btn btn-sm btn-primary" disabled={disabledActions} onClick={editHandler}>Edit</button> <button 
              className="btn btn-sm btn-danger" onClick={()=>deleteHandler(user)} disabled={disabledActions}>Delete</button>
            </td>
      </>) : (<>
            <td>
              <input type="text" value={user.id} className="form-control form-control-sm"  disabled/>
            </td>
            <td>
              <input type="text" value={user.name} className="form-control form-control-sm" name="name" onChange={onInputChange}/>
            </td>
            <td>
               <input type="text" value={user.email} disabled={mode === 'edit'} className="form-control form-control-sm" name="email" onChange={onInputChange}/>
            </td>
            <td>
              <input type="number" value={user.age} className="form-control form-control-sm" name="age" onChange={onInputChange}/>
            </td>
            <td>
              <button className="btn btn-sm btn-success" onClick={onSaveUpdate}>Save</button> <button 
              className="btn btn-sm btn-danger" onClick={()=>{
                cancelHandler();
                if(mode ==="edit"){
                  setUser(userData);
                }
              }}>Cancel</button>
            </td>
      </>)
    }
  </tr>
  </>
}

export default TableRow
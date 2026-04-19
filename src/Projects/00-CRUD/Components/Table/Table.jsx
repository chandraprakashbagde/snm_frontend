import React, { useEffect, useState } from 'react'
import TableHead from './TableHead'
import TableFooter from './TableFooter'
import TableRow from './TableRow'
import axios from '../../../../Utils/axios';
import Toast from '../../../../Utils/UI/Toast';


const Table = () => {
  const [users, setUsers] = useState([]);
  const [adding, setAdding] = useState(false);
  const [editUserid,seteditUserid] = useState(null);
  const disabled = adding || (editUserid !== null) ? true : false;

  const getUsers = () => {
    axios.get("/users").then((data) => {
      setUsers(data);
    });
  }

  useEffect(() => {
    getUsers();
  }, []);

  
  const onCancel = () => {
    setAdding(false);
    seteditUserid(null)
  }

  const onSave = (user) => {
    axios.post("/users",user).then((data) => {
      if(data.status){
        getUsers();
        onCancel();
      }
    });
  }

  const onDelete = (user) =>{
    axios.delete("/users/"+user.id).then((data) => {
      setUsers((prev)=>prev.filter((item)=>item.id !== user.id));
    });
  }

  const onUpdate = (user) => {
    axios.put("/users/"+user.id,user).then((data) => {
      if(data.status){
        seteditUserid(null)
      }
    });
  }

  return <>
    <table className="table table-striped table-bordered" style={{ tableLayout: "fixed" }}>
        <TableHead/>
        <tbody>
            {
              adding && <TableRow  mode="add" cancelHandler={onCancel} saveHandler={onSave}/>
            }
            {users.map((user) => (
                <TableRow 
                  key={user.id} 
                  userData={user} 
                  mode={editUserid && editUserid === user.id ? "edit" : "view"} 
                  editHandler={()=>seteditUserid(user.id)}
                  deleteHandler={onDelete}
                  cancelHandler={onCancel}
                  updateHandler={onUpdate}
                  disabledActions={disabled}
                />
            ))}
        </tbody>
    </table>
    <TableFooter onAddRow={()=>setAdding(true)} disabled={disabled}/>
  </>
}

export default Table
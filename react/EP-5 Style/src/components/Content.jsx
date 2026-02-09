import React, { useState } from 'react'
import styled from 'styled-components'
import Shop from './Shop';
import { FaTrashAlt } from "react-icons/fa";
import { FaEdit } from "react-icons/fa";
import { FaRegSave } from "react-icons/fa";
import { IoMdAddCircle } from "react-icons/io";



// List Rendering by using Array method and Map() function - it is used to display the items in UI
// Multiple object to store in array

const Content = () => {

  let [ items, setItems ] = useState([
    { id:1, label: "Html & Css", checked: true},
    { id:2, label: "Javascript", checked: true},
    { id:3, label: "React js", checked: false},
  ]);

  let [newItem, setNewItem] = useState( "" );
  let [isEditing, setIsEditing] = useState(false);
  let [currentEleId, setCurrentEleID] = useState(null)

  let handleChecked = (id)=>{
    let newListItems = items.map( (item)=>{ return item.id === id ?{...item, checked : !item.checked } : item } )

    setItems(newListItems)
  };

  let handleUpdate = (id) => {
    let listItem = items.find(item=> item.id === id)
    setNewItem( listItem.label )
    setIsEditing( true );
    setCurrentEleID(id)
    
  }
  let handleAddorSaveItem = () => {

        if(isEditing){
          let newListItems = items.map((item) => {
            return item.id === currentEleId ? {...item, label : newItem} : item
          })

          setItems( newListItems )
          setCurrentEleID(null)
          setNewItem( "" )
          setIsEditing(false)
        }

        else{
          setItems([...items, {id: items.length+1, label : newItem, checked: false } ] )
          setNewItem( "" )
        }
  }
  
//handleDelete => 3
//items => 1 !== 3 => True
//handleDelete => 3
//items =>  2!== 3 => True
//handleDelete => 3
//items => 3 !== 3 => False

  let handleDelete = (id) => {
    let newItems = items.filter(item => item.id !== id).map((item, index)=>{return {...item, id : index+1 };})
    setItems(newItems)
  }
  return (
    <main>
      <div>
        <input type="text" 
        value={newItem} 
        placeholder='Add New Item'
        onChange={ (e)=>{ setNewItem(e.target.value) } }
        />
      
        <button onClick={handleAddorSaveItem}>{ isEditing ? <FaRegSave color='green'/> : <IoMdAddCircle color='blue'/>  }{ " " }
        </button>
      </div>
     {/* <Shop user = {user}/> */}
     <ul>
      {
        items.map((item)=>{
          return( // Key Props accessing items by an id
            <li key={ item.id } className='item'> 
              <input type="checkbox" checked = {item.checked} onChange={()=> handleChecked(item.id)}/>
              <label>{ item.label }</label>
              <FaEdit 
              id= "edit" 
              role='button' 
              tabIndex={0} 
              onClick={()=>handleUpdate(item.id)}
              />
              <FaTrashAlt 
              id='delete' 
              role='button' 
              tabIndex={0} onClick={() => handleDelete(item.id)}
              />
            </li>
          )
        })
      }
     </ul>
    </main>
  );
}

export default Content
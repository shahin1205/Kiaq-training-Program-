import React, { useState } from 'react'


const SearchUser = ({onSearch}) => {

    const [search,setSearch]=useState("");

    const searchUser=(event)=>{
        event.preventDefault();
        onSearch(search.trim())

    }
  return (
    <>
    <div>SearchUser</div>
    <form onSubmit={searchUser}>
        <input type="text" value={search} onChange={(event)=>setSearch(event.target.value)} />
        <button type='submit'>search User</button>
    </form>
    </>
  )
}

export default SearchUser
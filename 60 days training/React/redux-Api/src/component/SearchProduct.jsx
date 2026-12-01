import { useState } from "react";

function SearchProduct({onSearch}){
    const [product, setProduct]=useState("");
    
    const search=(event)=>{
        event.preventDefault();
        onSearch(product.trim())
    }

    return <>
    <form action="" onSubmit={search} onInput={search}>
        <input type="text" placeholder="product name" value={product} onChange={(event)=> setProduct(event.target.value)}  />
        <button type="submit">search name</button>
    </form>
    </>
}
export default SearchProduct;
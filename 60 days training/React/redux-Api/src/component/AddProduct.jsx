import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../store/productSlice";

function AddProduct(){

    const [product,setProduct]=useState({titel:'' ,price:''})

    const dispatch=useDispatch();
    const productForm= (event)=>{
        event.preventDefault();
            if (!product.titel.trim() || !product.price.trim() ) return;

        const result=  dispatch(addProduct(product))
        console.log(product)

    }

    return(
        <>
        <form action="" onSubmit={productForm}>
            <label htmlFor="titel">titel</label>
            <input id="titel" type="text" placeholder="product name" value={product.titel}
             onChange={event=> setProduct({...product, titel:event.target.value}) } />
             <label htmlFor="price">Price</label>
             <input id="price" type="number" placeholder="price" value={product.price} onChange={event=>setProduct({...product, price:event.target.value})}/>
             <button type="submit">submit</button>
        </form>
        </>
    )
}

export default AddProduct;
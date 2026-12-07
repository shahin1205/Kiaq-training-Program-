import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../store/productSlice";
import Layout from '../components/Layout'
function AddProduct(){

    const [product,setProduct]=useState({title:'' ,price:''})

    const dispatch=useDispatch();
    const productForm= (event)=>{
        event.preventDefault();
            if (!product.title.trim() || !product.price.trim() ) return;

        const result=  dispatch(addProduct(product))
        console.log(result)

    }

    return(
        <Layout>
        <form action="" onSubmit={productForm}>
            <label htmlFor="title">Title</label>
            <input id="title" type="text" placeholder="product name" value={product.title}
             onChange={event=> setProduct({...product, title:event.target.value}) } />
             <label htmlFor="price">Price</label>
             <input id="price" type="number" placeholder="price" value={product.price} onChange={event=>setProduct({...product, price:event.target.value})}/>
             <label htmlFor="image">Image URL</label>
             <input id="image" type="text" placeholder="URL" value={product.images} onChange={event=>setProduct({...product, images:event.target.value})}/>
             <button type="submit">submit</button>
        </form>
        </Layout>
    )
}

export default AddProduct;
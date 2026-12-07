import { useDispatch, useSelector } from 'react-redux';
import {deleteProduct, fetchProduct} from '../store/productSlice';
import { useEffect, useState } from 'react';
import '../css/getcomponent.css'
import SearchProduct from './SearchProduct';
import Layout from '../components/Layout'

function GetProduct(){

    const dispatch=useDispatch();
    const { items, loading, error } = useSelector((state) => state.products);

    const [searchProduct, setSearchProduct]=useState("");


    useEffect(()=>{
        
        console.log(dispatch(fetchProduct()))
    },[dispatch]);

    
    const handleDelete = (id) => {
        dispatch(deleteProduct(id));
    };

    const filterProuct= items.filter((product)=>
        product.title.toLowerCase().includes(searchProduct.toLocaleLowerCase())
    );

    if(loading) return <p>Loading Products</p>;
    if(error) return <p>Error : {error}</p>

    return(
        <Layout>
        <SearchProduct onSearch={setSearchProduct} />
        <div className='product-list'>
            
        {filterProuct.length===0?( <p>product not fount</p>): ( filterProuct.map((product)=> (
            <div className="product-card" key={product.id}>
                <img className='image' src={product.images} alt="" />
                <h2>{product.title}</h2>
                <p>Rs. {product.price}</p>
                <button onClick={() => handleDelete(product.id)}>
                        Delete
                    </button>
            </div>
        ))
            
        )}
        </div>
        </Layout>
    )
}

export default GetProduct;
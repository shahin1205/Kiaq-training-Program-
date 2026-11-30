import { useDispatch, useSelector } from 'react-redux';
import {deleteProduct, fetchProduct} from '../store/productSlice';
import { useEffect } from 'react';
import '../css/getcomponent.css'

function GetProduct(){

    const dispatch=useDispatch();
    const { items, loading, error } = useSelector((state) => state.products);

    useEffect(()=>{
        
        console.log(dispatch(fetchProduct()))
    },[dispatch]);

    const handleDelete = (id) => {
        dispatch(deleteProduct(id));
    };

    if(loading) return <p>Loading Products</p>;
    if(error) return <p>Error : {error}</p>

    return(
        <div className='product-list'>
        {items.map((product)=> (
            <div className="product-card" key={product.id}>
                <img className='image' src={product.images} alt="" />
                <h2>{product.title}</h2>
                <p>{product.price}</p>
                <button onClick={() => handleDelete(product.id)}>
                        Delete
                    </button>
            </div>
        )
            
        )}
        </div>
    )
}

export default GetProduct;
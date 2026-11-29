import { useDispatch, useSelector } from 'react-redux';
import {deleteProduct, fetchProduct} from '../store/productSlice';
import { useEffect } from 'react';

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
        <>
        {items.map((product)=> (
            <div key={product.id}>
                <h2>{product.title}</h2>
                <p>{product.price}</p>
                <button onClick={() => handleDelete(product.id)}>
                        Delete
                    </button>
            </div>
        )
            
        )}
        </>
    )
}

export default GetProduct;
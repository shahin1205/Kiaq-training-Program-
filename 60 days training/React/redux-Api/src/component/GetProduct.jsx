import { useDispatch, useSelector } from 'react-redux';
import {fetchProduct} from '../store/productSlice';
import { useEffect } from 'react';

function GetProduct(){

    const dispatch=useDispatch();
    const { items, loading, error } = useSelector((state) => state.products);

    useEffect(()=>{
        dispatch(fetchProduct())
    },[dispatch]);

    if(loading) return <p>Loading Products</p>;
    if(error) return <p>Error : {error}</p>

    return(
        <>
        {items.map((product)=> (
            <div key={product.id}>
                <h2>{product.title}</h2>
                <p>{product.price}</p>
            </div>
        )
            
        )}
        </>
    )
}

export default GetProduct;
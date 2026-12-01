import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit";
import axios from 'axios';

const API_URL = 'https://dummyjson.com/products';

export const fetchProduct = createAsyncThunk(
    'products/fetchProduct',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(API_URL);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Unable to load employees. Is the API server running?');
        }
    }
);

export const addProduct = createAsyncThunk(
    'products/addProduct',
    async (product, { rejectWithValue }) => {
        try {
            const   response = await axios.post(`${API_URL}/add`, product);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || 'Unable to add employee.');
        }
    }
);

export const deleteProduct = createAsyncThunk(
    'products/deleteProduct',
    async (id, { rejectWithValue }) => {
        try {
            const response = await axios.delete(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Unable to delete product.'
            );
        }
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: { items: [], loading: false, error: null },
    reducers: {},

    extraReducers: (builder) => {
        builder
            .addCase(fetchProduct.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProduct.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.products; })
            .addCase(fetchProduct.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; })

            .addCase(addProduct.fulfilled, (state, action) => { state.items.push(action.payload); })
            .addCase(addProduct.rejected, (state, action) => { state.error = action.payload || action.error.message; })

            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.items = state.items.filter(
                    (product) => product.id !== action.payload.id
                );
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.error = action.payload || action.error.message;
            })
    }
})

export default productSlice.reducer;

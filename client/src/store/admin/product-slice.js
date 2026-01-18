


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
    isLoading: false,
    products: []
}

export const addNewProduct = createAsyncThunk("product/addNewProduct", async (formData) => {
    const response = await axios.post("http://localhost:3000/api/admin/product/add-product", formData,
        { headers: { "Content-Type": "application/json" } }
    );

    return response?.data;
})

export const getAllProducts = createAsyncThunk("product/getAllProducts", async () => {
    const response = await axios.get("http://localhost:3000/api/admin/product/all-products");
    return response?.data;
})

export const updateProduct = createAsyncThunk("product/updateProduct", async ({ id, formData }) => {
    const response = await axios.put(`http://localhost:3000/api/admin/product/update-product/${id}`, formData,
        { headers: { "Content-Type": "application/json" } }
    );
    return response?.data;
})

export const deleteProduct = createAsyncThunk("product/deleteProduct", async (id) => {
    const response = await axios.delete(`http://localhost:3000/api/admin/product/delete-product/${id}`);
    return response?.data;
})




const AdminProductSlice = createSlice({
    name: "adminProduct",
    initialState,
    reducers: {

    },
    extraReducers: (builder) => {
        builder.addCase(addNewProduct.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(addNewProduct.fulfilled, (state, action) => {
            state.isLoading = false;
            state.products.push(action.payload.data);
        })
        builder.addCase(addNewProduct.rejected, (state) => {
            state.isLoading = false;
            state.products = [];
        })
        builder.addCase(getAllProducts.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(getAllProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.products = action.payload.data;
        })
        builder.addCase(getAllProducts.rejected, (state) => {
            state.isLoading = false;
            state.products = [];
        })


    }
})

export default AdminProductSlice.reducer;
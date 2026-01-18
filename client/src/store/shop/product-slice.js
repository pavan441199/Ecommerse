

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";




const initialState = {
    isLoading: false,
    products: [],
    productDetails: null
}

export const getFilteredProducts = createAsyncThunk("product/getFilteredProducts", async ({ filterParams, sortParams }) => {
    const query = new URLSearchParams(
        {
            ...filterParams,
            sortBy: sortParams
        }
    ).toString();

    const response = await axios.get("http://localhost:3000/api/shop/product/get?" + query);
    return response?.data;
})

export const getProductDetails = createAsyncThunk("product/getProductDetails", async (id) => {
    const response = await axios.get("http://localhost:3000/api/shop/product/get/" + id);
    return response?.data;
})

const ShopProductSlice = createSlice({
    name: "shopProduct",
    initialState,
    reducers: {
        setProductDetails: (state, action) => {
            state.productDetails = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder.addCase(getFilteredProducts.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(getFilteredProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.products = action.payload.data;
        })
        builder.addCase(getFilteredProducts.rejected, (state) => {
            state.isLoading = false;
            state.products = [];
        })
        builder.addCase(getProductDetails.pending, (state) => {
            state.isLoading = true;
        })
        builder.addCase(getProductDetails.fulfilled, (state, action) => {
            state.isLoading = false;
            state.productDetails = action.payload.data;
        })
        builder.addCase(getProductDetails.rejected, (state) => {
            state.isLoading = false;
            state.productDetails = null;
        })
    }
})

export const { setProductDetails } = ShopProductSlice.actions;
export default ShopProductSlice.reducer;

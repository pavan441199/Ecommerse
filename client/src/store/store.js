import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth-slice/index";
import AdminProductSlice from "./admin/product-slice";
import ShopProductSlice from "./shop/product-slice";

const store = configureStore({
    reducer: {
        auth: authReducer,
        adminProduct: AdminProductSlice,
        shopProduct: ShopProductSlice,
    },
});

export default store;
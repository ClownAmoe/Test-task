import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";

import axios from "axios";

export type productProp = {
  id: number | string;
  imageUrl: string;
  name: string;
  count: number;
  size: { width?: number; height?: number };
  weight: string;
  comments: number[];
};

type productState = {
  products: productProp[];
};

const initialState: productState = {
  products: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        setProductAsync.fulfilled,
        (state, action: PayloadAction<productProp[]>) => {
          state.products = action.payload;
        }
      )
      .addCase(
        change.fulfilled,
        (state, action: PayloadAction<productProp>) => {
          const item = state.products.find((x) => x.id === action.payload.id);
          if (item) {
            item.comments = action.payload.comments;
            item.count = action.payload.count;
            item.imageUrl = action.payload.imageUrl;
            item.name = action.payload.name;
            item.size = action.payload.size;
            item.weight = action.payload.weight;
          }
        }
      )
      .addCase(
        addProduct.fulfilled,
        (state, action: PayloadAction<productProp>) => {
          state.products.push(action.payload);
        }
      )
      .addCase(delProduct.fulfilled, (state, action: PayloadAction<number>) => {
        state.products = state.products.filter(
          (product) => Number(product.id) !== Number(action.payload)
        );
      });
  },
});

export const setProductAsync = createAsyncThunk<
  productProp[],
  void,
  { rejectValue: string }
>("products/setProductAsync", async (_, thunkAPI) => {
  try {
    const resp = await axios.get<productProp[]>(
      "http://localhost:3000/products"
    );

    const productsWithNumberId = resp.data.map((product) => ({
      ...product,
      id: Number(product.id),
    }));

    return productsWithNumberId;
  } catch (e: any) {
    console.log(e);
    return thunkAPI.rejectWithValue("Error" + e);
  }
});

export const change = createAsyncThunk<
  productProp,
  productProp,
  { rejectValue: string }
>("product/change", async (updatedProduct, thunkAPI) => {
  try {
    const resp = await axios.put<productProp>(
      `http://localhost:3000/products/${updatedProduct.id}`,
      updatedProduct
    );
    return resp.data;
  } catch (e: any) {
    console.log(e);
    return thunkAPI.rejectWithValue("Error" + e);
  }
});

export const addProduct = createAsyncThunk<
  productProp,
  productProp,
  { rejectValue: string }
>("product/addProduct", async (newProduct, thunkAPI) => {
  try {
    const resp = await axios.post<productProp>(
      `http://localhost:3000/products/`,
      newProduct
    );
    return resp.data;
  } catch (e: any) {
    return thunkAPI.rejectWithValue("Error" + e);
  }
});

export const delProduct = createAsyncThunk<
  number,
  number,
  { rejectValue: string }
>("product/delProduct", async (id, thunkAPI) => {
  try {
    const resp = await axios.delete<productProp>(
      `http://localhost:3000/products/${id}`
    );
    return id;
  } catch (e: any) {
    return thunkAPI.rejectWithValue("Error" + e);
  }
});

export default productSlice.reducer;

import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const BASE_URL = "http://localhost:3000";

export const useProductStore = create((set, get) => ({
  //product state
  products: [],
  loading: false,
  error: null,

  //form state
  formData:{
    name: "",
    price: "",
    image: ""
  },

  setFormData: (formData)=> set({ formData }),
  resetForm: ()=> set({ formData: {name: "", price: "", image: ""}}),

  addProduct: async (e)=>{
    e.preventDefault();
    set({loading: true})

    try {
        const {formData}= get();
        await axios.post(`${BASE_URL}/api/products`, formData);
        await get().fetchProducts();
        get().resetForm();
        toast.success("Product added successfully 👍")
        document.getElementById("add_product_modal").close();
    } catch (error) {
       console.log("Error in addFunction function", error);
      toast.error("Something went wrong");
    }finally{
      set({loading: false})
    }
  },

  fetchProducts: async () => {
    set({ loading: true });
    try {
      const response = await axios.get(`${BASE_URL}/api/products`);
      set({ products: response.data.data, error: null });
      toast.success("Products fetched successfully 👍")
    } catch (err) {
      if (err.response?.status === 429)
        set({ error: "Rate limit exceed!", products: [] });
      else set({ error: "Something went wrong!", products: [] });
    } finally {
      set({ loading: false });
    }
  },

 deleteProduct: async (id) => {
  console.log("deleteProduct function called", id);
  set({ loading: true });

  try {
    await axios.delete(`${BASE_URL}/api/products/${id}`);

    const { products } = get();
    set({
      products: products.filter((product) => product.id !== id),
    });

    toast.success("Product deleted successfully 👍");
  } catch (error) {
    console.log("Error in deleteProduct function", error);
    toast.error("Something went wrong");
  } finally {
    set({ loading: false });
  }
},



}));

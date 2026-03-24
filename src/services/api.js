import axios from "axios";

const BASE_URL = "https://fakestoreapi.com";

export const fetch_products = async () => {
    try{
        const res = await axios.get(`${BASE_URL}/products`);
        return res.data;
    }
    catch (err) {
        console.error(err);
        throw err;
    }
}

export const fetch_users = async () => {
    try{
        const res = await axios.get(`${BASE_URL}/users`);
        return res.data;
    }
    catch (err) {
        console.error(err);
        throw err;
    }
}

export const fetch_carts = async () => {
    try{
        const res = await axios.get(`${BASE_URL}/carts`);
        return res.data;
    }
    catch (err) {
        console.error(err);
        throw err;
    }
}

export const auth_users = async (credentials) =>{
    try{
        const res = await axios.post(`${BASE_URL}/auth/login`, credentials);
        return res.data;
    }
    catch(err){
        console.error(err);
        throw err;
    }
}

export const user_signup = async (credentials) =>{
    try{
        const res = await axios.post(`${BASE_URL}/users`, credentials);
        return res.data;
    }
    catch(err){
        console.error(err);
        throw err;
    }
}

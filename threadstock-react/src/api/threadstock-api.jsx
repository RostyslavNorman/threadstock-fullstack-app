const BASE_URL = 'http://localhost:8080/api';

const authHeader = () => ({
    'Authorization': window.localStorage.getItem('token')
});

const jsonHeaders = () => ({
    'Content-Type': 'application/json',
    ...authHeader()
});

// Throws an Error with the server's message if the response is not OK
const handle = async (res) => {
    if (res.status === 204) return null;
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.msg || `Request failed (${res.status})`);
    return data;
};

// ---------- Clothes ----------
export const getClothes = async (category) => {
    const query = category ? `?category=${encodeURIComponent(category)}` : '';
    return handle(await fetch(`${BASE_URL}/clothes${query}`, { headers: authHeader() }));
};

export const getItem = async (id) =>
    handle(await fetch(`${BASE_URL}/clothes/${id}`, { headers: authHeader() }));

export const addItem = async (data) =>
    handle(await fetch(`${BASE_URL}/clothes`, {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify(data)
    }));

export const updateItem = async (data) =>
    handle(await fetch(`${BASE_URL}/clothes/${data._id}`, {
        method: 'PUT',
        headers: jsonHeaders(),
        body: JSON.stringify(data)
    }));

export const deleteItem = async (id) =>
    handle(await fetch(`${BASE_URL}/clothes/${id}`, {
        method: 'DELETE',
        headers: authHeader()
    }));

// ---------- Favourites ----------
export const getFavourites = async () =>
    handle(await fetch(`${BASE_URL}/clothes/list`, { headers: authHeader() }));

export const addFavourite = async (itemId) =>
    handle(await fetch(`${BASE_URL}/clothes/list`, {
        method: 'POST',
        headers: jsonHeaders(),
        body: JSON.stringify({ itemId })
    }));

export const removeFavourite = async (itemId) =>
    handle(await fetch(`${BASE_URL}/clothes/list/${itemId}`, {
        method: 'DELETE',
        headers: authHeader()
    }));

// ---------- Users ----------
export const login = async (username, password) => {
    const response = await fetch(`${BASE_URL}/users`, {
        headers: { 'Content-Type': 'application/json' },
        method: 'post',
        body: JSON.stringify({ username, password })
    });
    return response.json();
};

export const signup = async (username, password) => {
    const response = await fetch(`${BASE_URL}/users?action=register`, {
        headers: { 'Content-Type': 'application/json' },
        method: 'post',
        body: JSON.stringify({ username, password })
    });
    return response.json();
};
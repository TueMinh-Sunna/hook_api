import { useState, useEffect, useReducer, useMemo, useCallback } from "react";
import axios from "axios";

export default function HooksDemo() {
    // useReducer
    function reducer(state, action) {
        switch (action.type) {
            case "add":
                return [...state, "Todo"];
            case "remove":
                return state.slice(0, -1);
            default:
                return state;
        }
    }

    const [todos, dispatch] = useReducer(reducer, []);

    // useMemo
    // giả tính toán nặng
    const total = useMemo(() => {
        return todos.length * 100;
    }, [todos]); // chỉ đổi khi todos đổi

    // useCallback
    // tránh tạo lại function mỗi lần render
    const increment = useCallback(() => {
        setCount(c => c + 1);
    }, []);

    // Fake API
    const [posts, setPosts] = useState([]);
    const API = "https://jsonplaceholder.typicode.com/posts";

    // Get fetch
    useEffect(() => {
        fetch(API)
            .then(res => res.json())
            .then(data => {
                setPosts(data.slice(0, 3));
            });
    }, []);

    // Post axios
    const addPost = async () => {
        const res = await axios.post(API, {
            title: "New post"
        });
        setPosts([res.data, ...posts]);
    };

    // Update axios
    const updatePost = async (id) => {
        const res = await axios.put(`${API}/${id}`, {
            title: "Updated post"
        });

        setPosts(
            posts.map(p =>
                p.id === id ? { ...p, title: res.data.title } : p
            )
        );
    };

    // Delete async
    const deletePost = async (id) => {
        await fetch(`${API}/${id}`, { method: "DELETE" });
        setPosts(posts.filter(p => p.id !== id));
    };

    return (
        <div style={{ padding: 20 }}>
            <h3>useReducer</h3>
            <button onClick={() => dispatch({ type: "add" })}>Add</button>
            <button onClick={() => dispatch({ type: "remove" })}>Remove</button>
            <p>Todos: {todos.length}</p>
            <br /><br />

            <h3>useMemo</h3>
            <p>Total: {total}</p>
            <br /><br />

            <h3>Fake API, useState, useEffect</h3>
            <button onClick={addPost}>Add Post</button>

            {posts.map(p => (
                <div key={p.id}>
                    {p.title}
                    <button onClick={() => updatePost(p.id)}>update</button>
                    <button onClick={() => deletePost(p.id)}>x</button>
                </div>
            ))}

        </div>
    );
}
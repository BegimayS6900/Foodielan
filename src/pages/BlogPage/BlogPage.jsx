import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from './Blog.module.css'

const BlogPage = () => {
    const [blog, setBlog] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("https://68ae92a9b91dfcdd62b98a15.mockapi.io/api/foods/blog")
            .then(({ data }) => {
                // Подсмотреть структуру, один раз достаточно
                // console.log(data)
                setBlog(data);
                setError(null);
            })
            .catch((e) => setError(e.message || "Ошибка запроса"))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading…</p>;
    if (error) return <p>Error: {error}</p>;
    if (blog.length === 0) return <p>Loading...</p>;

    return (
        <div className="container">
            <div className={styles.cards}>
                {blog.map((item) => (
                    <div className={styles.card}>
                        {item.image && (
                            <img src={item.image} alt={item.title} />
                        )}
                        <div className={styles.text}>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
};

export default BlogPage;



import axios from 'axios'
import React from 'react'

const BlogPage = () => {
    const [blog, setBlog] = React.useState([])

    React.useEffect(() => {
        axios.get("https://68ae92a9b91dfcdd62b98a15.mockapi.io/api/foods/blog")
            .then( ({data}) => {
                console.log(data);
            })
    }, [])

    return (
        <div>BlogPage</div>
    )
}

export default BlogPage
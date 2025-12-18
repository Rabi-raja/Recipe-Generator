import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GetData = () => {
  const [posts, setPosts] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      setPosts(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="getData">
      {posts.map((post) => (
        <div key={post.id} className="getMap">
          <p>User: {post.userId}</p>
          <p>Title: {post.title}</p>
          <p>Body: {post.body}</p>
        </div>
      ))}
    </div>
  );
};

export default GetData;

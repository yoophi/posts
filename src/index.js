import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import posts from './routes/posts.js';

const app = new Hono();

// Welcome route
app.get('/', (c) => {
  return c.json({
    message: 'Welcome to Posts API',
    version: '1.0.0',
    endpoints: {
      posts: {
        'GET /posts': 'Get all posts',
        'GET /posts/:id': 'Get a post by ID',
        'POST /posts': 'Create a new post',
        'PUT /posts/:id': 'Update a post',
        'DELETE /posts/:id': 'Delete a post'
      }
    }
  });
});

// Register posts routes
app.route('/posts', posts);

const port = process.env.PORT || 3000;

console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port: port
});

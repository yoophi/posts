import { Hono } from 'hono';

const posts = new Hono();

// In-memory storage for posts
let postsStore = [];
let nextId = 1;

/**
 * GET /posts - Get all posts
 */
posts.get('/', (c) => {
  return c.json({
    success: true,
    data: postsStore,
    count: postsStore.length
  });
});

/**
 * GET /posts/:id - Get a post by ID
 */
posts.get('/:id', (c) => {
  const id = parseInt(c.req.param('id'));
  const post = postsStore.find(p => p.id === id);

  if (!post) {
    return c.json({
      success: false,
      error: 'Post not found'
    }, 404);
  }

  return c.json({
    success: true,
    data: post
  });
});

/**
 * POST /posts - Create a new post
 */
posts.post('/', async (c) => {
  try {
    const body = await c.req.json();

    // Validation
    if (!body.title || !body.content) {
      return c.json({
        success: false,
        error: 'Title and content are required'
      }, 400);
    }

    const newPost = {
      id: nextId++,
      title: body.title,
      content: body.content,
      author: body.author || 'Anonymous',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    postsStore.push(newPost);

    return c.json({
      success: true,
      data: newPost
    }, 201);
  } catch (error) {
    return c.json({
      success: false,
      error: 'Invalid request body'
    }, 400);
  }
});

/**
 * PUT /posts/:id - Update a post
 */
posts.put('/:id', async (c) => {
  try {
    const id = parseInt(c.req.param('id'));
    const body = await c.req.json();

    const postIndex = postsStore.findIndex(p => p.id === id);

    if (postIndex === -1) {
      return c.json({
        success: false,
        error: 'Post not found'
      }, 404);
    }

    const updatedPost = {
      ...postsStore[postIndex],
      title: body.title || postsStore[postIndex].title,
      content: body.content || postsStore[postIndex].content,
      author: body.author || postsStore[postIndex].author,
      updatedAt: new Date().toISOString()
    };

    postsStore[postIndex] = updatedPost;

    return c.json({
      success: true,
      data: updatedPost
    });
  } catch (error) {
    return c.json({
      success: false,
      error: 'Invalid request body'
    }, 400);
  }
});

/**
 * DELETE /posts/:id - Delete a post
 */
posts.delete('/:id', (c) => {
  const id = parseInt(c.req.param('id'));
  const postIndex = postsStore.findIndex(p => p.id === id);

  if (postIndex === -1) {
    return c.json({
      success: false,
      error: 'Post not found'
    }, 404);
  }

  const deletedPost = postsStore[postIndex];
  postsStore.splice(postIndex, 1);

  return c.json({
    success: true,
    data: deletedPost
  });
});

export default posts;

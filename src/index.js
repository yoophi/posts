import { Hono } from 'hono';
import { serve } from '@hono/node-server';

// Infrastructure Layer
import { InMemoryPostRepository } from './infrastructure/repositories/InMemoryPostRepository.js';

// Application Layer (Use Cases)
import { CreatePost } from './application/usecases/CreatePost.js';
import { GetPost } from './application/usecases/GetPost.js';
import { GetAllPosts } from './application/usecases/GetAllPosts.js';
import { UpdatePost } from './application/usecases/UpdatePost.js';
import { DeletePost } from './application/usecases/DeletePost.js';

// Presentation Layer
import { PostController } from './presentation/controllers/PostController.js';
import { createPostRoutes } from './presentation/routes/posts.js';

/**
 * Dependency Injection Container
 * Clean Architecture의 핵심: 의존성 주입을 통한 레이어 간 결합도 감소
 */
function createApp() {
  // 1. Infrastructure Layer - Repository 생성
  const postRepository = new InMemoryPostRepository();

  // 2. Application Layer - Use Cases 생성 (Repository 주입)
  const createPost = new CreatePost(postRepository);
  const getPost = new GetPost(postRepository);
  const getAllPosts = new GetAllPosts(postRepository);
  const updatePost = new UpdatePost(postRepository);
  const deletePost = new DeletePost(postRepository);

  // 3. Presentation Layer - Controller 생성 (Use Cases 주입)
  const postController = new PostController(
    createPost,
    getPost,
    getAllPosts,
    updatePost,
    deletePost
  );

  // 4. HTTP Framework - Hono 앱 생성
  const app = new Hono();

  // Welcome route
  app.get('/', (c) => {
    return c.json({
      message: 'Welcome to Posts API - Clean Architecture',
      version: '2.0.0',
      architecture: 'Clean Architecture (Domain-Driven Design)',
      layers: {
        domain: 'Entities and Repository Interfaces',
        application: 'Use Cases (Business Logic)',
        infrastructure: 'Repository Implementations',
        presentation: 'Controllers and Routes'
      },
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

  // 5. Register routes with controller
  const postsRoutes = createPostRoutes(postController);
  app.route('/posts', postsRoutes);

  return app;
}

// Application 생성 및 서버 시작
const app = createApp();
const port = process.env.PORT || 3000;

console.log(`🚀 Server is running on http://localhost:${port}`);
console.log(`📚 Clean Architecture implemented successfully!`);

serve({
  fetch: app.fetch,
  port: port
});

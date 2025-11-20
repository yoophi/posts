import { Hono } from 'hono';

/**
 * Posts Routes
 * HTTP 라우팅 정의
 * @param {PostController} postController - Post 컨트롤러
 */
export function createPostRoutes(postController) {
  const posts = new Hono();

  // GET /posts - 모든 Posts 조회
  posts.get('/', (c) => postController.getAll(c));

  // GET /posts/:id - 특정 Post 조회
  posts.get('/:id', (c) => postController.getById(c));

  // POST /posts - 새로운 Post 생성
  posts.post('/', (c) => postController.create(c));

  // PUT /posts/:id - Post 업데이트
  posts.put('/:id', (c) => postController.update(c));

  // DELETE /posts/:id - Post 삭제
  posts.delete('/:id', (c) => postController.delete(c));

  return posts;
}

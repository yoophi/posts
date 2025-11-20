/**
 * Post Controller
 * HTTP 요청을 Use Cases로 전달하고 응답을 생성
 * Presentation Layer - Use Cases와 HTTP 프레임워크를 연결
 */
export class PostController {
  constructor(createPost, getPost, getAllPosts, updatePost, deletePost) {
    this.createPost = createPost;
    this.getPost = getPost;
    this.getAllPosts = getAllPosts;
    this.updatePost = updatePost;
    this.deletePost = deletePost;
  }

  /**
   * 모든 Posts 조회
   */
  async getAll(c) {
    const result = await this.getAllPosts.execute();
    return c.json(result, 200);
  }

  /**
   * 특정 Post 조회
   */
  async getById(c) {
    const id = c.req.param('id');
    const result = await this.getPost.execute(id);

    if (!result.success) {
      return c.json(result, 404);
    }

    return c.json(result, 200);
  }

  /**
   * 새로운 Post 생성
   */
  async create(c) {
    const body = await c.req.json();
    const result = await this.createPost.execute(body);

    if (!result.success) {
      return c.json(result, 400);
    }

    return c.json(result, 201);
  }

  /**
   * Post 업데이트
   */
  async update(c) {
    const id = c.req.param('id');
    const body = await c.req.json();
    const result = await this.updatePost.execute(id, body);

    if (!result.success) {
      if (result.error === 'Post not found') {
        return c.json(result, 404);
      }
      return c.json(result, 400);
    }

    return c.json(result, 200);
  }

  /**
   * Post 삭제
   */
  async delete(c) {
    const id = c.req.param('id');
    const result = await this.deletePost.execute(id);

    if (!result.success) {
      return c.json(result, 404);
    }

    return c.json(result, 200);
  }
}

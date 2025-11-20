import { IPostRepository } from '../../domain/repositories/IPostRepository.js';
import { Post } from '../../domain/entities/Post.js';

/**
 * In-Memory Post Repository Implementation
 * IPostRepository 인터페이스의 구체적인 구현
 * 메모리 기반 저장소 (프로덕션 환경에서는 DB로 교체 가능)
 */
export class InMemoryPostRepository extends IPostRepository {
  constructor() {
    super();
    this.posts = [];
    this.nextId = 1;
  }

  /**
   * 새로운 Post 저장
   */
  async save(post) {
    const newPost = new Post({
      ...post,
      id: this.nextId++,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    this.posts.push(newPost);
    return newPost;
  }

  /**
   * ID로 Post 조회
   */
  async findById(id) {
    const post = this.posts.find(p => p.id === parseInt(id));
    return post || null;
  }

  /**
   * 모든 Post 조회
   */
  async findAll() {
    return [...this.posts];
  }

  /**
   * Post 업데이트
   */
  async update(post) {
    const index = this.posts.findIndex(p => p.id === post.id);

    if (index === -1) {
      return null;
    }

    this.posts[index] = post;
    return post;
  }

  /**
   * Post 삭제
   */
  async deleteById(id) {
    const index = this.posts.findIndex(p => p.id === parseInt(id));

    if (index === -1) {
      return false;
    }

    this.posts.splice(index, 1);
    return true;
  }
}

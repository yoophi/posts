import { Post } from '../../domain/entities/Post.js';

/**
 * Create Post Use Case
 * 새로운 Post를 생성하는 비즈니스 로직
 */
export class CreatePost {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  /**
   * Use Case 실행
   * @param {Object} data - { title, content, author }
   * @returns {Promise<{success: boolean, data?: Post, errors?: string[]}>}
   */
  async execute(data) {
    // 1. Post 엔티티 생성
    const post = Post.create(data);

    // 2. 비즈니스 규칙 검증
    const validation = post.validate();
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    // 3. Repository를 통해 저장
    const savedPost = await this.postRepository.save(post);

    return {
      success: true,
      data: savedPost.toJSON()
    };
  }
}

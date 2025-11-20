/**
 * Update Post Use Case
 * Post를 업데이트하는 비즈니스 로직
 */
export class UpdatePost {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  /**
   * Use Case 실행
   * @param {number} id - Post ID
   * @param {Object} data - { title?, content?, author? }
   * @returns {Promise<{success: boolean, data?: Post, error?: string, errors?: string[]}>}
   */
  async execute(id, data) {
    // 1. 기존 Post 조회
    const post = await this.postRepository.findById(id);

    if (!post) {
      return {
        success: false,
        error: 'Post not found'
      };
    }

    // 2. Post 업데이트
    post.update(data);

    // 3. 비즈니스 규칙 검증
    const validation = post.validate();
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors
      };
    }

    // 4. Repository를 통해 업데이트
    const updatedPost = await this.postRepository.update(post);

    return {
      success: true,
      data: updatedPost.toJSON()
    };
  }
}

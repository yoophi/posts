/**
 * Get Post Use Case
 * 특정 Post를 조회하는 비즈니스 로직
 */
export class GetPost {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  /**
   * Use Case 실행
   * @param {number} id - Post ID
   * @returns {Promise<{success: boolean, data?: Post, error?: string}>}
   */
  async execute(id) {
    const post = await this.postRepository.findById(id);

    if (!post) {
      return {
        success: false,
        error: 'Post not found'
      };
    }

    return {
      success: true,
      data: post.toJSON()
    };
  }
}

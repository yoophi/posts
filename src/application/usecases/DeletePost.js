/**
 * Delete Post Use Case
 * Post를 삭제하는 비즈니스 로직
 */
export class DeletePost {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  /**
   * Use Case 실행
   * @param {number} id - Post ID
   * @returns {Promise<{success: boolean, error?: string}>}
   */
  async execute(id) {
    const deleted = await this.postRepository.deleteById(id);

    if (!deleted) {
      return {
        success: false,
        error: 'Post not found'
      };
    }

    return {
      success: true
    };
  }
}

/**
 * Get All Posts Use Case
 * 모든 Post를 조회하는 비즈니스 로직
 */
export class GetAllPosts {
  constructor(postRepository) {
    this.postRepository = postRepository;
  }

  /**
   * Use Case 실행
   * @returns {Promise<{success: boolean, data: {posts: Post[], count: number}}>}
   */
  async execute() {
    const posts = await this.postRepository.findAll();

    return {
      success: true,
      data: {
        posts: posts.map(post => post.toJSON()),
        count: posts.length
      }
    };
  }
}

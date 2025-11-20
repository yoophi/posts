/**
 * Post Repository Interface
 * Repository 패턴의 인터페이스 정의
 * 의존성 역전 원칙(DIP)을 위한 추상화
 */
export class IPostRepository {
  /**
   * 새로운 Post 저장
   * @param {Post} post - 저장할 Post 엔티티
   * @returns {Promise<Post>} 저장된 Post (ID 포함)
   */
  async save(post) {
    throw new Error('Method not implemented');
  }

  /**
   * ID로 Post 조회
   * @param {number} id - Post ID
   * @returns {Promise<Post|null>} Post 엔티티 또는 null
   */
  async findById(id) {
    throw new Error('Method not implemented');
  }

  /**
   * 모든 Post 조회
   * @returns {Promise<Post[]>} Post 엔티티 배열
   */
  async findAll() {
    throw new Error('Method not implemented');
  }

  /**
   * Post 업데이트
   * @param {Post} post - 업데이트할 Post 엔티티
   * @returns {Promise<Post|null>} 업데이트된 Post 또는 null
   */
  async update(post) {
    throw new Error('Method not implemented');
  }

  /**
   * Post 삭제
   * @param {number} id - 삭제할 Post ID
   * @returns {Promise<boolean>} 삭제 성공 여부
   */
  async deleteById(id) {
    throw new Error('Method not implemented');
  }
}

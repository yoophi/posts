/**
 * Post Entity
 * 핵심 비즈니스 엔티티 - 외부 프레임워크에 의존하지 않음
 */
export class Post {
  constructor({ id, title, content, author = 'Anonymous', createdAt, updatedAt }) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
    this.createdAt = createdAt || new Date().toISOString();
    this.updatedAt = updatedAt || new Date().toISOString();
  }

  /**
   * 비즈니스 규칙: Post 유효성 검증
   */
  validate() {
    const errors = [];

    if (!this.title || this.title.trim() === '') {
      errors.push('Title is required');
    }

    if (!this.content || this.content.trim() === '') {
      errors.push('Content is required');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  /**
   * Post 업데이트
   */
  update({ title, content, author }) {
    if (title !== undefined) this.title = title;
    if (content !== undefined) this.content = content;
    if (author !== undefined) this.author = author;
    this.updatedAt = new Date().toISOString();
  }

  /**
   * JSON 직렬화
   */
  toJSON() {
    return {
      id: this.id,
      title: this.title,
      content: this.content,
      author: this.author,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }

  /**
   * Post 생성 팩토리 메서드
   */
  static create({ title, content, author }) {
    return new Post({
      id: null, // ID는 Repository에서 할당
      title,
      content,
      author
    });
  }
}

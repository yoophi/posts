# Posts API

Node.js와 Hono를 사용한 RESTful Posts API

## 기술 스택

- Node.js
- Hono (웹 프레임워크)
- In-memory 저장소

## 설치

```bash
npm install
```

## 실행

```bash
# 개발 모드 (자동 재시작)
npm run dev

# 프로덕션 모드
npm start
```

서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

## API 엔드포인트

### 1. 모든 게시물 조회
```
GET /posts
```

**응답 예시:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "첫 번째 게시물",
      "content": "게시물 내용",
      "author": "홍길동",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

### 2. 특정 게시물 조회
```
GET /posts/:id
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "첫 번째 게시물",
    "content": "게시물 내용",
    "author": "홍길동",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### 3. 게시물 생성
```
POST /posts
```

**요청 바디:**
```json
{
  "title": "게시물 제목",
  "content": "게시물 내용",
  "author": "작성자 (선택사항, 기본값: Anonymous)"
}
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "게시물 제목",
    "content": "게시물 내용",
    "author": "홍길동",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### 4. 게시물 수정
```
PUT /posts/:id
```

**요청 바디:**
```json
{
  "title": "수정된 제목",
  "content": "수정된 내용",
  "author": "수정된 작성자"
}
```

### 5. 게시물 삭제
```
DELETE /posts/:id
```

**응답 예시:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "삭제된 게시물",
    ...
  }
}
```

## 사용 예시

### curl 사용

```bash
# 게시물 생성
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{"title":"테스트 게시물","content":"테스트 내용","author":"홍길동"}'

# 모든 게시물 조회
curl http://localhost:3000/posts

# 특정 게시물 조회
curl http://localhost:3000/posts/1

# 게시물 수정
curl -X PUT http://localhost:3000/posts/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"수정된 제목","content":"수정된 내용"}'

# 게시물 삭제
curl -X DELETE http://localhost:3000/posts/1
```

## 프로젝트 구조

```
posts/
├── src/
│   ├── index.js          # 메인 서버 파일
│   └── routes/
│       └── posts.js      # Posts API 라우트
├── package.json
├── .gitignore
└── README.md
```
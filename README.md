# Posts API

Node.js와 Hono를 사용한 경량 RESTful Posts API 서버입니다. In-memory 저장소를 사용하여 빠르고 간단하게 게시물 CRUD 작업을 수행할 수 있습니다.

## 주요 기능

- 게시물 생성, 조회, 수정, 삭제 (CRUD)
- In-memory 저장소로 빠른 응답 속도
- RESTful API 설계
- 입력 검증 및 에러 핸들링
- JSON 형식의 일관된 응답 구조

## 기술 스택

- **Node.js** - JavaScript 런타임
- **Hono** - 초경량 웹 프레임워크
- **@hono/node-server** - Node.js용 Hono 어댑터

## 요구사항

- Node.js 18.0.0 이상

## 설치

```bash
npm install
```

## 실행

```bash
# 개발 모드 (파일 변경 시 자동 재시작)
npm run dev

# 프로덕션 모드
npm start
```

서버는 기본적으로 `http://localhost:3000`에서 실행됩니다.

## 환경 변수

- `PORT` - 서버 포트 (기본값: 3000)

## API 엔드포인트

### 0. API 정보 조회
```
GET /
```

루트 경로에서 API 정보와 사용 가능한 엔드포인트 목록을 확인할 수 있습니다.

**응답 예시:**
```json
{
  "message": "Welcome to Posts API",
  "version": "1.0.0",
  "endpoints": {
    "posts": {
      "GET /posts": "Get all posts",
      "GET /posts/:id": "Get a post by ID",
      "POST /posts": "Create a new post",
      "PUT /posts/:id": "Update a post",
      "DELETE /posts/:id": "Delete a post"
    }
  }
}
```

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

## 에러 응답

API는 다음과 같은 형식의 에러 응답을 반환합니다:

```json
{
  "success": false,
  "error": "에러 메시지"
}
```

### HTTP 상태 코드

- `200` - 성공 (조회, 수정)
- `201` - 생성 성공
- `400` - 잘못된 요청 (필수 필드 누락, 잘못된 JSON 형식)
- `404` - 리소스를 찾을 수 없음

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

## 특징

- **경량**: Hono 프레임워크를 사용하여 매우 가볍고 빠름
- **간단한 설정**: 별도의 데이터베이스 설정 없이 바로 실행 가능
- **개발 친화적**: Node.js의 `--watch` 플래그를 사용한 자동 재시작
- **타입 안전**: ES Modules 사용
- **RESTful 설계**: 표준 HTTP 메서드와 상태 코드 사용

## 주의사항

- 이 프로젝트는 In-memory 저장소를 사용하므로, 서버가 재시작되면 모든 데이터가 초기화됩니다.
- 프로덕션 환경에서는 데이터베이스를 연결하여 사용하는 것을 권장합니다.

## 라이센스

ISC
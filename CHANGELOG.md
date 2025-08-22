# Changelog - AI 데이터 검증 플랫폼

## [2025-07-30] - Neon DB → Supabase 마이그레이션

### 🔄 Changed
- **데이터베이스 연결**: Neon DB에서 Supabase PostgreSQL로 마이그레이션
- **ORM 드라이버**: `@neondatabase/serverless` → `drizzle-orm/postgres-js` + `postgres`
- **환경 변수 로딩**: `dotenv.config()` → `dotenv.config({ path: 'app.drizzle' })`

### ➕ Added
- **쿼리 로깅 시스템**: SQL 쿼리 및 파라미터 실시간 로깅
- **API 로깅**: 모든 API 엔드포인트에 상세 로깅 추가
  - 📦 데이터 조회 로그
  - ➕ 데이터 생성 로그  
  - 📊 통계 계산 로그
- **PostgreSQL 디버그 로깅**: 연결 상태 및 알림 로깅
- **에러 로깅**: 모든 데이터베이스 작업 에러 추적

### 🗑️ Removed
- **MemStorage 클래스**: 메모리 스토리지 완전 제거
- **조건부 스토리지 선택**: PostgresStorage만 사용하도록 강제
- **sampleData.ts**: 더 이상 사용하지 않는 샘플 데이터 파일 제거

### 🔧 Fixed
- **AttributeVerification.tsx**: `useQuery` import 누락 문제 해결
- **환경 변수 로딩**: `app.drizzle` 파일에서 환경 변수 올바르게 로드

### 📝 Configuration Changes

#### server/storage.ts
```typescript
// Database connection with logging
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:54322/postgres';
const sql = postgres(DATABASE_URL, {
  debug: true,  // Enable query logging
  onnotice: (notice) => console.log('PostgreSQL Notice:', notice),
});
const db = drizzle(sql, {
  logger: {
    logQuery: (query, params) => {
      console.log('🔍 SQL Query:', query);
      if (params && params.length > 0) {
        console.log('📝 Parameters:', params);
      }
    }
  }
});

// Always use PostgreSQL storage with Supabase
export const storage = new PostgresStorage();
```

#### server/index.ts
```typescript
import dotenv from "dotenv";
dotenv.config({ path: 'app.drizzle' });
```

#### app.drizzle
```env
# Local Supabase (Docker) Database Configuration
DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:54322/postgres
NODE_ENV=development
PORT=3001
SESSION_SECRET=your-session-secret-here
```

### 🧪 Testing Results
- ✅ **API 연결**: 모든 엔드포인트 정상 작동
- ✅ **데이터 CRUD**: 제품 생성/조회/업데이트 성공
- ✅ **통계 계산**: 대시보드 통계 정상 작동 (총 6개 제품, 완료율 33.3%)
- ✅ **쿼리 로깅**: SQL 쿼리 및 API 호출 로깅 활성화
- ✅ **스키마 마이그레이션**: `npx supabase db reset` & `npm run db:push` 성공

### 📚 Documentation Updates
- **README.md**: Supabase 설정 가이드 추가
- **로컬 Docker Supabase 설정 방법** 문서화
- **환경 변수 설정 가이드** 추가
- **데이터베이스 연결 문자열 형식** 안내

### 🔍 Logging Features
다음과 같은 로그가 이제 콘솔에 출력됩니다:

```
🔍 SQL Query: SELECT * FROM products
📝 Parameters: []
📦 Fetching products from database...
✅ Retrieved 6 products

➕ Creating new product: {...}
🔍 SQL Query: INSERT INTO products (...) VALUES (...)
✅ Product created with ID: 7

📊 Calculating dashboard stats...
✅ Dashboard stats: {totalProducts: 6, completedProducts: 2, pendingProducts: 4, completionRate: 33.3}
```

### 🚀 Deployment Notes
- **환경**: 로컬 Supabase Docker 인스턴스 사용
- **포트**: 3001 (애플리케이션), 54322 (PostgreSQL)
- **시작 명령어**: `npx tsx server/index.ts` 또는 `npm run dev`

### ⚠️ Breaking Changes
- **메모리 스토리지 제거**: 이제 데이터베이스 연결 없이는 실행 불가
- **환경 변수 필수**: `app.drizzle` 파일의 `DATABASE_URL` 설정 필수

---

### Next Steps
- [ ] 프로덕션 Supabase 인스턴스 연결 준비
- [ ] 로그 레벨 설정 (개발/프로덕션 환경별)
- [ ] 데이터베이스 인덱스 최적화
- [ ] API 응답 시간 모니터링
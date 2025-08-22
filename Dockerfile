# 다단계 빌드를 사용하여 최적화된 Docker 이미지 생성
FROM node:18-alpine AS builder

# 작업 디렉토리 설정
WORKDIR /app

# package.json과 package-lock.json 복사
COPY package*.json ./

# 빌드를 위해 모든 의존성 설치 (devDependencies 포함)
RUN npm ci && npm cache clean --force

# 소스 코드 복사
COPY . .

# 클라이언트 빌드
RUN npm run build

# 프로덕션 이미지
FROM node:18-alpine AS production

# 작업 디렉토리 설정
WORKDIR /app

# 보안을 위해 non-root 사용자 생성
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# package.json 복사
COPY package*.json ./

# 모든 의존성 설치 (esbuild가 external로 처리한 패키지들 필요)
RUN npm ci && npm cache clean --force

# 빌드된 파일과 필요한 소스 복사
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/migrations ./migrations

# 사용자 권한 변경
RUN chown -R nextjs:nodejs /app
USER nextjs

# 포트 노출
EXPOSE 3001

# 환경 변수 설정
ENV NODE_ENV=production
ENV PORT=3001

# 헬스체크 추가
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3001/api/products', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

# 애플리케이션 시작
CMD ["npm", "start"]

# Stage 1: React 프로젝트 빌드
FROM node:22-alpine AS builder

WORKDIR /app

# 패키지 정보 복사
COPY package.json package-lock.json ./

# 의존성 설치
RUN npm ci

# 소스 코드 복사
COPY . .

#빌드 시 API 주소 전달받기
ARG VITE_API_BASE_URL
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL

# Vite 빌드
RUN npm run build


# Stage 2: Nginx 실행
FROM nginx:alpine

# Nginx 기본 설정 제거
RUN rm /etc/nginx/conf.d/default.conf

# 사용자 정의 Nginx 설정 복사
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 빌드 결과물 복사
COPY --from=builder /app/dist /usr/share/nginx/html

# 서비스 포트
EXPOSE 80

# Nginx 실행
CMD ["nginx", "-g", "daemon off;"]

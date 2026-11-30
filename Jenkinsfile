node {
    def imageName = 'eunsolee/moari-frontend'
    def isPR = env.CHANGE_ID != null
    def isReleaseBranch = (env.BRANCH_NAME == 'develop' || env.BRANCH_NAME == 'main')
    def tag = "${env.BRANCH_NAME.replaceAll('[^A-Za-z0-9_.-]', '-')}-${env.BUILD_NUMBER}"
    // Jenkins 전역 환경변수에서 읽음 (Vite가 빌드 시점에 번들에 주입)
    def apiBaseUrl = env.VITE_API_BASE_URL?.trim() ?: ''
    def image

    try {
        if (isReleaseBranch && !apiBaseUrl) {
            error "VITE_API_BASE_URL이 비어 있습니다. Jenkins 전역 환경변수를 확인하세요. (branch=${env.BRANCH_NAME})"
        }

        stage('Checkout') {
            checkout scm
        }

        stage('Lint & Build') {
            // Dockerfile(node:22-alpine)과 Node 메이저 버전을 맞춤
            docker.image('node:22-slim').inside('-e HOME=/tmp -e CI=true') {
                withEnv(["VITE_API_BASE_URL=${apiBaseUrl}"]) {
                    sh 'npm ci'
                    sh 'npm run lint'
                    sh 'npm run build'
                }
            }
        }

        stage('Build') {
            withEnv(["VITE_API_BASE_URL=${apiBaseUrl}"]) {
                // 작은따옴표 Groovy 문자열: 셸이 "$VITE_API_BASE_URL"을 확장
                image = docker.build("${imageName}:${tag}", '--build-arg VITE_API_BASE_URL="$VITE_API_BASE_URL" .')
            }
        }

        if (!isPR && isReleaseBranch) {
            stage('Push') {
                docker.withRegistry('https://index.docker.io/v1/', 'dockerhub') {
                    image.push(tag)
                    image.push(env.BRANCH_NAME == 'main' ? 'latest' : 'develop')
                }
            }
        } else {
            echo "Push 생략 (PR=${isPR}, branch=${env.BRANCH_NAME})"
        }
    } finally {
        sh "docker rmi ${imageName}:${tag} ${imageName}:latest ${imageName}:develop || true"
    }
}

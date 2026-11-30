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

        if (!isPR && env.BRANCH_NAME == 'main') {
            stage('Deploy to GKE') {
                // 이번 빌드 태그로 이미지 교체 (워크스페이스 파일만 바뀌고 커밋되지 않음)
                sh "sed -i 's|eunsolee/moari-frontend:.*|eunsolee/moari-frontend:${tag}|' k8s/frontend.yaml"

                // k8s/ 폴더 전체 금지: 배포 대상이 아닌 파일까지 적용될 수 있음
                step([
                    $class: 'KubernetesEngineBuilder',
                    projectId: 'moari-gke-lab',
                    clusterName: 'moari-gke',
                    location: 'asia-northeast3',
                    manifestPattern: 'k8s/frontend.yaml',
                    credentialsId: '28f43764-032f-4eb5-817b-6460e5832e3b',
                    verifyDeployments: true
                ])
            }
        }
    } finally {
        sh "docker rmi ${imageName}:${tag} ${imageName}:latest ${imageName}:develop || true"
    }
}

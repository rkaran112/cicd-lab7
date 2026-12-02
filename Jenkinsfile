pipeline {
    agent any
    environment {
        IMAGE     = "cicd-demo-app:${env.BUILD_NUMBER}"
        CONTAINER = "cicd-demo"
    }
    stages {
        stage('Checkout') {
            steps { checkout scm }
        }
        stage('Build') {
            steps { dir('app') { sh 'npm run build' } }
        }
        stage('Test') {
            steps { dir('app') { sh 'npm test' } }
        }
        stage('Docker Build') {
            steps { dir('app') { sh 'docker build -t $IMAGE .' } }
        }
        stage('Deploy') {
            steps {
                sh '''
                docker rm -f $CONTAINER || true
                docker run -d --name $CONTAINER -p 8081:3000 $IMAGE
                '''
            }
        }
        stage('Verify') {
            steps {
                sh 'sleep 3'
                sh 'docker exec $CONTAINER wget -qO- http://localhost:3000/health'
            }
        }
    }
    post {
        success { echo 'Pipeline succeeded - app live at http://localhost:8081' }
        failure { echo 'Pipeline failed' }
    }
}

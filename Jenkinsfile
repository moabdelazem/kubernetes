pipeline {
    agent any

    environment {
        COMMIT_HASH = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
        IMAGE_NAME = "moabdelazem/node-app:${COMMIT_HASH}"
    }

    stages {
        stage('Build Docker Image') {
            steps {
            }
        }
        stage('Push Docker Image') {
            steps {
                script {
                    docker.withRegistry('https://registry.hub.docker.com', 'dockerhub-credentials') {
                        docker.image("my-node-app:latest").push()
                    }
                }
            }
        }
    }
}
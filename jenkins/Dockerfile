FROM jenkins/jenkins:lts-jdk17
USER root
RUN apt-get update && apt-get install -y docker.io nodejs npm && rm -rf /var/lib/apt/lists/*
RUN echo 'jenkins.model.Jenkins.get().disableSecurity()' > /dev/null
USER jenkins

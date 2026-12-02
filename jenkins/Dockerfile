FROM jenkins/jenkins:lts-jdk17
USER root
RUN apt-get update && apt-get install -y docker.io nodejs npm && rm -rf /var/lib/apt/lists/*
USER jenkins
RUN jenkins-plugin-cli --plugins workflow-aggregator git pipeline-stage-view
ENV JAVA_OPTS="-Djenkins.install.runSetupWizard=false"
COPY disable-security.groovy /usr/share/jenkins/ref/init.groovy.d/disable-security.groovy

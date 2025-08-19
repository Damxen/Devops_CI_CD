/*
  Jenkinsfile pour le TP.
  - Poll la branche DEV (pas de webhook)
  - Ne déploie que si trigger-jenkins.txt a changé dans le dernier commit
  - Déploiement simulé (copie d'un dossier)
*/

pipeline {
  agent any

  triggers {
    // toutes les 2 minutes
    pollSCM('H/2 * * * *')
  }

  environment {
    BRANCH = "DEV"
  }

  stages {
    stage('Checkout') {
      steps {
        // Remplacer l'URL par le bon repo
        git branch: "${BRANCH}", url: 'https://gitlab.com/'
      }
    }

    stage('Vérif trigger') {
      steps {
        script {
          def changed = sh(
            script: 'git log -1 --name-only | grep -xc "trigger-jenkins.txt" || true',
            returnStdout: true
          ).trim()
          if (changed != "1") {
            echo "Pas de trigger détecté"
            currentBuild.result = 'NOT_BUILT'
            error('Pas de déclencheur')
          } else {
            echo "Trigger détecté."
          }
        }
      }
    }

    stage('Récup artefacts (simple)') {
      steps {
        sh '''
          if [ -f artifact.tar.gz ]; then
            rm -rf deploy_build && mkdir -p deploy_build
            tar -xzf artifact.tar.gz -C deploy_build
          else
            echo "Pas d'archive local."
          fi
        '''
      }
    }

    stage('Déploiement (simulation)') {
      steps {
        sh '''
          mkdir -p /tmp/app-demo
          if [ -d deploy_build/build ]; then
            cp -R deploy_build/build /tmp/app-demo/
          else
            # fallback : si pas d'artefacts, on copie juste le dossier build du repo si présent
            [ -d build ] && cp -R build /tmp/app-demo/ || echo "Rien à déployer (TP)"
          fi
          echo "Déployé dans /tmp/app-demo"
        '''
      }
    }

    stage('Nettoyage du trigger') {
      steps {
        sh '''
          git config user.email "mail@exemple.local"
          git config user.name "Jenkins"
          git rm -f trigger-jenkins.txt || true
          git commit -m "ci: rm trigger-jenkins.txt (post-deploy) [skip ci]" || true
          # Pas de push par défaut (TP). 
          # git push origin ${BRANCH}
        '''
      }
    }
  }

  post {
    success {
      echo "[OK] Déploiement terminé."
    }
    failure {
      echo "[KO] Voir logs Jenkins."
    }
  }
}

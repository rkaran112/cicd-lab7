// Local lab only: open Jenkins without a login so the demo runs unattended.
import jenkins.model.*
import hudson.security.*
def j = Jenkins.get()
j.setSecurityRealm(SecurityRealm.NO_AUTHENTICATION)
j.setAuthorizationStrategy(AuthorizationStrategy.UNSECURED)
j.save()

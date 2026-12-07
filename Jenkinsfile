def commonCustomEnvs = [
  // Added the below to fix permissions issue with the cache
  'GATSBY_CACHE_DIR=.gatsby-cache',
  'GATSBY_INTERNAL_CACHE_DIR=.cache',
  'GATSBY_TELEMETRY_DISABLED=1',
  'NODE_OPTIONS=--no-warnings',
  // Amount of available vCPUs, to avoid OOM - https://www.gatsbyjs.com/docs/how-to/performance/resolving-out-of-memory-issues/#try-reducing-the-number-of-cores
  // https://github.com/jenkins-infra/jenkins-infra/tree/production/hieradata/clients/controller.ci.jenkins.io.yaml#L327
  'GATSBY_CPU_COUNT=2',
]

buildWebsite([
  deployFolder: 'public',
  customEnvsDevelopment: commonCustomEnvs,
  customEnvsProduction: commonCustomEnvs,
])

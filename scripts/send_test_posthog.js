/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs')
const path = require('path')
const rawPostHog = require('posthog-node')
const PostHog = rawPostHog.PostHog || rawPostHog.default || rawPostHog

// Load .env file from project root (simple parser, no deps)
function loadEnv(file) {
  try {
    const content = fs.readFileSync(file, 'utf8')
    content.split(/\r?\n/).forEach(line => {
      const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/)
      if (m) {
        let [, k, v] = m
        // remove optional surrounding quotes
        v = v.replace(/^"|"$/g, '')
        process.env[k] = v
      }
    })
  } catch {
    // ignore missing .env
  }
}

loadEnv(path.resolve(__dirname, '..', '.env'))

const key = process.env.POSTHOG_KEY || process.env.NEXT_PUBLIC_POSTHOG_KEY
const host = process.env.POSTHOG_HOST || process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://app.posthog.com'

if (!key) {
  console.error('No PostHog key found in environment (POSTHOG_KEY or NEXT_PUBLIC_POSTHOG_KEY)')
  process.exit(1)
}

const client = new PostHog(key, { host })

;(async () => {
  try {
    const distinctId = 'dev_test_' + Date.now()
    console.log('Sending test event with distinctId=', distinctId)
    await client.capture({ distinctId, event: 'repo_test_event', properties: { source: 'scripts/send_test_posthog.js' } })
    console.log('Event sent — waiting for flush')
  } catch (err) {
    console.error('Error sending event:', err)
  } finally {
    // ensure flush
    await client.shutdown()
    console.log('Shutdown complete')
  }
})()

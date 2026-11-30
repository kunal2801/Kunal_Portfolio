import { defineCloudflareConfig } from '@opennextjs/cloudflare'

export default defineCloudflareConfig({
  // Optional: enable R2 incremental cache once an R2 bucket is provisioned:
  // https://opennext.js.org/cloudflare/caching
})

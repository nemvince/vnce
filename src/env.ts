import { defineEnvVars } from '@sveltejs/kit/env'

export const variables = defineEnvVars({
  CACHE_DIR: { static: true },
  GITHUB_TOKEN: { static: true },
  GITHUB_USER: { static: true },
  PUBLIC_UMAMI: { public: true, static: true },
  PUBLIC_UMAMI_SCRIPT_URL: { public: true, static: true },
  PUBLIC_UMAMI_WEBSITE_ID: { public: true, static: true }
})

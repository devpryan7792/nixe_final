import { createClient } from '@insforge/sdk'

const appkey = import.meta.env.VITE_INSFORGE_APPKEY || 'dummy_appkey'
const region = import.meta.env.VITE_INSFORGE_REGION || 'dummy_region'
const apiKey = import.meta.env.VITE_INSFORGE_API_KEY || 'dummy_apikey'
const ossHost = import.meta.env.VITE_INSFORGE_OSS_HOST || 'http://dummy.host'

let client;
try {
  client = createClient({
    baseUrl: ossHost,
    anonKey: apiKey,
    appkey,
    region
  })
} catch (e) {
  console.warn("Mocking insforge client because initialization failed:", e.message)
  client = {
    auth: {
      getCurrentUser: async () => ({ data: { user: null }, error: null }),
      signInWithPassword: async () => ({ data: null, error: new Error("Auth not configured") }),
      signUp: async () => ({ data: null, error: new Error("Auth not configured") }),
      signOut: async () => {}
    }
  }
}

export const insforge = client;

export function createClient() {
  return {
    auth: {
      signInWithPassword: async (credentials: { email: string; password: string }) => {
        const response = await fetch(
          `${process.env.SUPABASE_NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=password`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              apikey: proSUPABASE_NEXT_PUBLIC_SUPABASE_ANON_KEY_ANON_KEY!,
            },
            body: JSON.stringify(credentials),
          },
        )
        return response.json()
      },
      signUp: async (credentials: { email: string; password: string; options?: any }) => {
        const response = await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
          },
          body: JSON.stringify(credentials),
        })
        return response.json()
      },
    },
  }
}

import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },

        setAll(cookiesToSet) {
          cookiesToSet.forEach(
            ({ name, value }) => {
              request.cookies.set(
                name,
                value,
              )
            },
          )

          response = NextResponse.next({
            request,
          })

          cookiesToSet.forEach(
            ({ name, value, options }) => {
              response.cookies.set(
                name,
                value,
                options,
              )
            },
          )
        },
      },
    },
  )

  /*
   * IMPORTANT:
   *
   * getUser() validates the current Supabase
   * session and also allows the Supabase SSR
   * client to refresh the session when necessary.
   *
   * Do not manually check for a cookie such as
   * "sb-auth-token".
   */
  const {
    data: { user },
  } = await supabase.auth.getUser()

  /*
   * Protect every /admin route.
   */
  if (
    request.nextUrl.pathname.startsWith("/admin") &&
    !user
  ) {
    const url = request.nextUrl.clone()

    url.pathname = "/auth/login"

    return NextResponse.redirect(url)
  }

  return response
}

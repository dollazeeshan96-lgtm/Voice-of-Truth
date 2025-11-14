import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SignupSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Check Your Email</CardTitle>
          <CardDescription>We&apos;ve sent you a confirmation link</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-foreground/80">
            Please check your email and click the confirmation link to complete your signup. You&apos;ll then be able to
            sign in to your account.
          </p>
          <div className="space-y-3">
            <Link href="/" className="block">
              <Button variant="outline" className="w-full bg-transparent">
                Return to Home
              </Button>
            </Link>
            <Link href="/auth/login" className="block">
              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Go to Sign In</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

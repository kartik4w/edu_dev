import Link from "next/link"
import Image from "next/image"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="container flex flex-1 flex-col items-center justify-center py-12">
        <div className="mx-auto w-full max-w-md space-y-6 bg-white p-8 rounded-lg shadow-md">
          <div className="flex justify-center mb-6">
            <Image src="/images/logo.png" alt="CodeCompiler Logo" width={200} height={60} />
          </div>
          <div className="space-y-2 text-center">
            <h1 className="text-3xl font-bold text-blue-800">Login</h1>
            <p className="text-gray-500">Enter your credentials to access your account</p>
          </div>
          <LoginForm />
          <div className="text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-blue-600 hover:text-blue-800 underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1 relative">
        <div className="absolute inset-0 w-full h-full">
          <Image src="/images/background.jpeg" alt="Background" fill style={{ objectFit: "cover" }} priority />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <section className="container py-24 flex flex-col items-center text-center relative z-10">
          <h1 className="text-4xl font-bold mb-6 text-white">Code, Compile, Create</h1>
          <p className="text-lg text-gray-200 max-w-2xl mb-10">
            An online compiler platform for web development and data structures & algorithms practice. Write, test, and
            improve your code all in one place.
          </p>
          <Link href="/signup">
            <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700">
              Get Started <ArrowRight size={16} />
            </Button>
          </Link>
        </section>
        <section className="container py-16 relative z-10">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border rounded-lg p-8 flex flex-col items-center text-center bg-blue-50/90 backdrop-blur-sm shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-blue-800">Web Development</h2>
              <p className="text-gray-700 mb-6">
                Write HTML, CSS, and JavaScript code and see the results in real-time. Perfect for front-end development
                practice.
              </p>
              <Link href="/login">
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  Try Web Compiler
                </Button>
              </Link>
            </div>
            <div className="border rounded-lg p-8 flex flex-col items-center text-center bg-blue-50/90 backdrop-blur-sm shadow-md">
              <h2 className="text-2xl font-bold mb-4 text-blue-800">DSA Practice</h2>
              <p className="text-gray-700 mb-6">
                Solve data structures and algorithms problems using C++, Java, or Python. Improve your problem-solving
                skills.
              </p>
              <Link href="/login">
                <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                  Try DSA Compiler
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-6 bg-blue-100 relative z-10">
        <div className="container text-center text-blue-800">
          &copy; {new Date().getFullYear()} CodeCompiler. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

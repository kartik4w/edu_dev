"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Menu, X, User } from "lucide-react"

export function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username] = useState("Kartik Developer")

  useEffect(() => {
    setIsLoggedIn(pathname.includes("/dashboard") || pathname.includes("/compiler") || pathname.includes("/profile"))
  }, [pathname])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          <Link href="/" className="flex items-center">
            <Image src="/images/logo.png" alt="CodeCompiler Logo" width={150} height={40} className="mr-2" />
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-1">
          <Link href="/">
            <Button variant={pathname === "/" ? "default" : "ghost"} className="text-sm">
              Home
            </Button>
          </Link>

          {isLoggedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant={pathname === "/dashboard" ? "default" : "ghost"} className="text-sm">
                  Dashboard
                </Button>
              </Link>
              <Link href="/compiler/web">
                <Button variant={pathname === "/compiler/web" ? "default" : "ghost"} className="text-sm">
                  Web IDE
                </Button>
              </Link>
              <Link href="/compiler/dsa">
                <Button variant={pathname === "/compiler/dsa" ? "default" : "ghost"} className="text-sm">
                  DSA IDE
                </Button>
              </Link>
              <Link href={`/profile/${encodeURIComponent(username)}`}>
                <Button
                  variant={pathname.includes("/profile") ? "default" : "ghost"}
                  className="text-sm flex items-center gap-2"
                >
                  <User className="h-4 w-4" />
                  Profile
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="outline" className="text-sm ml-2 bg-transparent">
                  Teacher
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" className="text-sm ml-2 bg-transparent">
                  Logout
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="text-sm">
                  Login
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="default" className="text-sm">
                  Sign Up
                </Button>
              </Link>
              <Link href="/admin/login">
                <Button variant="outline" className="text-sm ml-2 bg-transparent">
                  Teacher Login
                </Button>
              </Link>
            </>
          )}
        </nav>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMenu}>
          {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t">
          <div className="container py-3 flex flex-col space-y-2">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              <Button variant={pathname === "/" ? "default" : "ghost"} className="w-full justify-start">
                Home
              </Button>
            </Link>

            {isLoggedIn ? (
              <>
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <Button variant={pathname === "/dashboard" ? "default" : "ghost"} className="w-full justify-start">
                    Dashboard
                  </Button>
                </Link>
                <Link href="/compiler/web" onClick={() => setIsMenuOpen(false)}>
                  <Button variant={pathname === "/compiler/web" ? "default" : "ghost"} className="w-full justify-start">
                    Web IDE
                  </Button>
                </Link>
                <Link href="/compiler/dsa" onClick={() => setIsMenuOpen(false)}>
                  <Button variant={pathname === "/compiler/dsa" ? "default" : "ghost"} className="w-full justify-start">
                    DSA IDE
                  </Button>
                </Link>
                <Link href={`/profile/${encodeURIComponent(username)}`} onClick={() => setIsMenuOpen(false)}>
                  <Button
                    variant={pathname.includes("/profile") ? "default" : "ghost"}
                    className="w-full justify-start"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </Button>
                </Link>
                <Link href="/admin/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Teacher
                  </Button>
                </Link>
                <Link href="/" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Logout
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="ghost" className="w-full justify-start">
                    Login
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="default" className="w-full justify-start">
                    Sign Up
                  </Button>
                </Link>
                <Link href="/admin/login" onClick={() => setIsMenuOpen(false)}>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    Teacher Login
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

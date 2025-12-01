"use client"

import { Suspense } from "react"
import { WebCompiler } from "@/components/web-compiler"

function WebCompilerContent() {
  return <WebCompiler />
}

export default function WebCompilerPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">
          <WebCompilerContent />
        </main>
      </div>
    </Suspense>
  )
}

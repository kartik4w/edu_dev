"use client"

import { Suspense } from "react"
import { DSACompiler } from "@/components/dsa-compiler"

function DSACompilerContent() {
  return <DSACompiler />
}

export default function DSACompilerPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-screen">Loading...</div>}>
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">
          <DSACompilerContent />
        </main>
      </div>
    </Suspense>
  )
}

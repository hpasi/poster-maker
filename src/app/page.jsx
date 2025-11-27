import Link from 'next/link'

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Poster Maker</h1>
      <p className="mb-6">A starter editor to create logos and posters. Click below to open the editor.</p>
      <Link href="/editor" className="px-4 py-2 bg-blue-600 text-white rounded">Open Editor</Link>
    </div>
  )
}

import dynamic from 'next/dynamic'
const Editor = dynamic(()=>import('../../components/Editor'), { ssr: false })

export default function EditorPage() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Editor</h2>
      <Editor />
    </div>
  )
}

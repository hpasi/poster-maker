import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'

const DB_DIR = path.join(process.cwd(), 'data')
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR)

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { project } = req.body
  if (!project) return res.status(400).json({ error: 'no project' })
  const id = project.id || uuidv4()
  const file = path.join(DB_DIR, `${id}.json`)
  fs.writeFileSync(file, JSON.stringify({ ...project, id }, null, 2))
  res.status(200).json({ ok: true, id })
}

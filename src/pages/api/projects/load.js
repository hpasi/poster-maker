import fs from 'fs'
import path from 'path'

const DB_DIR = path.join(process.cwd(), 'data')

export default function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end()
  const { id } = req.query
  if (!id) return res.status(400).json({ error: 'id required' })
  const file = path.join(DB_DIR, `${id}.json`)
  if (!fs.existsSync(file)) return res.status(404).json({ error: 'not found' })
  const data = JSON.parse(fs.readFileSync(file, 'utf8'))
  res.status(200).json({ project: data })
}

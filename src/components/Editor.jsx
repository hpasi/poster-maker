'use client'
import React, { useRef, useState } from 'react'
import { Stage, Layer, Rect, Text } from 'react-konva'
import { v4 as uuidv4 } from 'uuid'
import axios from 'axios'

export default function Editor() {
  const stageRef = useRef()
  const [items, setItems] = useState([
    { id: uuidv4(), type: 'text', text: 'Your Title', x: 200, y: 100, fontSize: 36, fill: '#111' }
  ])

  const addText = () => setItems(prev => [...prev, { id: uuidv4(), type: 'text', text: 'New text', x:150, y:150, fontSize:24, fill:'#000' }])
  const addRect = () => setItems(prev => [...prev, { id: uuidv4(), type:'rect', x:100, y:100, width:120, height:80, fill:'#ff6b6b' }])

  const onDragEnd = (id, e) => {
    setItems(prev => prev.map(it => it.id===id ? {...it, x: e.target.x(), y: e.target.y()} : it))
  }

  const saveProject = async () => {
    const project = { id: uuidv4(), items }
    try {
      const res = await axios.post('/api/projects/save', { project })
      if (res.data.ok) alert('Saved: ' + res.data.id)
    } catch (err) {
      alert('Save failed: ' + err.message)
    }
  }

  return (
    <div className="flex gap-6">
      <div className="w-[820px] h-[600px] bg-white p-2 editor-canvas">
        <Stage width={800} height={600} ref={stageRef}>
          <Layer>
            {items.map(it => it.type === 'text' ? (
              <Text key={it.id} text={it.text} x={it.x} y={it.y} fontSize={it.fontSize} fill={it.fill} draggable onDragEnd={(e)=>onDragEnd(it.id,e)} />
            ) : (
              <Rect key={it.id} x={it.x} y={it.y} width={it.width} height={it.height} fill={it.fill} draggable onDragEnd={(e)=>onDragEnd(it.id,e)} />
            ))}
          </Layer>
        </Stage>
      </div>
      <div className="w-60">
        <button onClick={addText} className="w-full mb-2 px-3 py-2 bg-gray-200 rounded">Add Text</button>
        <button onClick={addRect} className="w-full mb-2 px-3 py-2 bg-gray-200 rounded">Add Shape</button>
        <button onClick={saveProject} className="w-full mt-4 px-3 py-2 bg-blue-600 text-white rounded">Save Project</button>
      </div>
    </div>
  )
}

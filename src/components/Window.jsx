import { useState, useRef, useEffect } from 'react'
import '../styles/Window.css'

function Window({ 
  id, 
  title, 
  children, 
  position, 
  size, 
  zIndex, 
  isActive,
  onClose, 
  onMinimize, 
  onFocus,
  onPositionChange,
  onSizeChange 
}) {
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const windowRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - dragStart.x
        const deltaY = e.clientY - dragStart.y
        onPositionChange({
          x: position.x + deltaX,
          y: position.y + deltaY
        })
        setDragStart({ x: e.clientX, y: e.clientY })
      } else if (isResizing) {
        const deltaX = e.clientX - resizeStart.x
        const deltaY = e.clientY - resizeStart.y
        onSizeChange({
          width: Math.max(400, resizeStart.width + deltaX),
          height: Math.max(300, resizeStart.height + deltaY)
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setIsResizing(false)
    }

    if (isDragging || isResizing) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, isResizing, dragStart, resizeStart, position, onPositionChange, onSizeChange])

  const handleTitleBarMouseDown = (e) => {
    if (e.target.closest('.window-controls')) return
    setIsDragging(true)
    setDragStart({ x: e.clientX, y: e.clientY })
    onFocus()
  }

  const handleResizeMouseDown = (e) => {
    e.stopPropagation()
    setIsResizing(true)
    setResizeStart({ 
      x: e.clientX, 
      y: e.clientY,
      width: size.width,
      height: size.height
    })
    onFocus()
  }

  return (
    <div
      ref={windowRef}
      className={`window ${isActive ? 'active' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size.width}px`,
        height: `${size.height}px`,
        zIndex
      }}
      onMouseDown={onFocus}
    >
      <div className="window-title-bar" onMouseDown={handleTitleBarMouseDown}>
        <div className="window-controls">
          <button className="window-button close" onClick={onClose}></button>
          <button className="window-button minimize" onClick={onMinimize}></button>
          <button className="window-button maximize"></button>
        </div>
        <div className="window-title">{title}</div>
      </div>
      <div className="window-content">
        {children}
      </div>
      <div className="window-resize-handle" onMouseDown={handleResizeMouseDown}></div>
    </div>
  )
}

export default Window

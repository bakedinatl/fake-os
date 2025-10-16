import { useState, useEffect } from 'react'
import '../styles/MenuBar.css'

function MenuBar() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric'
    })
  }

  return (
    <div className="menu-bar">
      <div className="menu-bar-left">
        <div className="menu-item apple-logo"></div>
        <div className="menu-item">Finder</div>
        <div className="menu-item">File</div>
        <div className="menu-item">Edit</div>
        <div className="menu-item">View</div>
        <div className="menu-item">Go</div>
        <div className="menu-item">Window</div>
        <div className="menu-item">Help</div>
      </div>
      <div className="menu-bar-right">
        <div className="menu-item">{formatDate(currentTime)}</div>
        <div className="menu-item">{formatTime(currentTime)}</div>
      </div>
    </div>
  )
}

export default MenuBar

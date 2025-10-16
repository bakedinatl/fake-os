import { useState } from 'react'
import MenuBar from './components/MenuBar'
import Desktop from './components/Desktop'
import Dock from './components/Dock'
import Window from './components/Window'
import Finder from './components/Finder'
import { fileSystem } from './data/fileSystem'
import './styles/App.css'

function App() {
  const [windows, setWindows] = useState([])
  const [nextZIndex, setNextZIndex] = useState(100)
  const [activeWindowId, setActiveWindowId] = useState(null)

  const openWindow = (type, content = null, title = 'Window') => {
    const newWindow = {
      id: Date.now(),
      type,
      title,
      content,
      position: { x: 100 + windows.length * 30, y: 100 + windows.length * 30 },
      size: { width: 800, height: 600 },
      zIndex: nextZIndex,
      minimized: false
    }
    setWindows([...windows, newWindow])
    setNextZIndex(nextZIndex + 1)
    setActiveWindowId(newWindow.id)
  }

  const closeWindow = (id) => {
    setWindows(windows.filter(w => w.id !== id))
    if (activeWindowId === id) {
      setActiveWindowId(null)
    }
  }

  const minimizeWindow = (id) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, minimized: true } : w
    ))
  }

  const restoreWindow = (id) => {
    const window = windows.find(w => w.id === id)
    if (window) {
      setWindows(windows.map(w => 
        w.id === id ? { ...w, minimized: false, zIndex: nextZIndex } : w
      ))
      setNextZIndex(nextZIndex + 1)
      setActiveWindowId(id)
    }
  }

  const focusWindow = (id) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, zIndex: nextZIndex } : w
    ))
    setNextZIndex(nextZIndex + 1)
    setActiveWindowId(id)
  }

  const updateWindowPosition = (id, position) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, position } : w
    ))
  }

  const updateWindowSize = (id, size) => {
    setWindows(windows.map(w => 
      w.id === id ? { ...w, size } : w
    ))
  }

  const handleDockItemClick = (app) => {
    if (app.id === 'finder') {
      openWindow('finder', fileSystem, 'Finder')
    } else if (app.id === 'safari') {
      openWindow('browser', null, 'Safari')
    } else if (app.id === 'mail') {
      openWindow('mail', null, 'Mail')
    } else if (app.id === 'terminal') {
      openWindow('terminal', null, 'Terminal')
    }
  }

  return (
    <div className="app">
      <MenuBar />
      <Desktop>
        {windows.map(window => (
          !window.minimized && (
            <Window
              key={window.id}
              id={window.id}
              title={window.title}
              position={window.position}
              size={window.size}
              zIndex={window.zIndex}
              isActive={activeWindowId === window.id}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onFocus={() => focusWindow(window.id)}
              onPositionChange={(pos) => updateWindowPosition(window.id, pos)}
              onSizeChange={(size) => updateWindowSize(window.id, size)}
            >
              {window.type === 'finder' && (
                <Finder 
                  fileSystem={window.content} 
                  onOpenProject={(project) => {
                    openWindow('project', project, project.name)
                  }}
                />
              )}
              {window.type === 'project' && (
                <div className="project-content">
                  <h2>{window.content.name}</h2>
                  <p>{window.content.description}</p>
                  {window.content.url && (
                    <a href={window.content.url} target="_blank" rel="noopener noreferrer">
                      View Project →
                    </a>
                  )}
                  {window.content.tech && (
                    <div className="tech-stack">
                      <h3>Tech Stack:</h3>
                      <ul>
                        {window.content.tech.map((tech, i) => (
                          <li key={i}>{tech}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              {window.type === 'browser' && (
                <div className="browser-content">
                  <div className="browser-toolbar">
                    <input type="text" value="https://example.com" readOnly />
                  </div>
                  <div className="browser-page">
                    <h1>Welcome to Safari</h1>
                    <p>This is a placeholder browser window.</p>
                  </div>
                </div>
              )}
              {window.type === 'mail' && (
                <div className="mail-content">
                  <h2>Mail</h2>
                  <p>Contact: your.email@example.com</p>
                </div>
              )}
              {window.type === 'terminal' && (
                <div className="terminal-content">
                  <div>Last login: {new Date().toLocaleString()}</div>
                  <div>user@portfolio ~ % <span className="cursor">_</span></div>
                </div>
              )}
            </Window>
          )
        ))}
      </Desktop>
      <Dock 
        windows={windows}
        onItemClick={handleDockItemClick}
        onWindowRestore={restoreWindow}
      />
    </div>
  )
}

export default App

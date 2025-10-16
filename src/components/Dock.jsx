import '../styles/Dock.css'

const dockApps = [
  { id: 'finder', name: 'Finder', icon: '📁' },
  { id: 'safari', name: 'Safari', icon: '🧭' },
  { id: 'mail', name: 'Mail', icon: '✉️' },
  { id: 'terminal', name: 'Terminal', icon: '⌨️' },
]

function Dock({ windows, onItemClick, onWindowRestore }) {
  const minimizedWindows = windows.filter(w => w.minimized)

  return (
    <div className="dock-container">
      <div className="dock">
        {dockApps.map(app => (
          <div
            key={app.id}
            className="dock-item"
            onClick={() => onItemClick(app)}
            title={app.name}
          >
            <div className="dock-icon">{app.icon}</div>
            {windows.some(w => !w.minimized && w.type === app.id) && (
              <div className="dock-indicator"></div>
            )}
          </div>
        ))}
        {minimizedWindows.length > 0 && <div className="dock-separator"></div>}
        {minimizedWindows.map(window => (
          <div
            key={window.id}
            className="dock-item minimized-window"
            onClick={() => onWindowRestore(window.id)}
            title={window.title}
          >
            <div className="dock-icon">📄</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dock

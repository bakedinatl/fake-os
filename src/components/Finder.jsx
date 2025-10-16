import { useState } from 'react'
import '../styles/Finder.css'

function Finder({ fileSystem, onOpenProject }) {
  const [currentPath, setCurrentPath] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)

  const getCurrentFolder = () => {
    let current = fileSystem
    for (const pathItem of currentPath) {
      current = current.children.find(child => child.name === pathItem)
    }
    return current
  }

  const currentFolder = getCurrentFolder()

  const handleItemClick = (item) => {
    setSelectedItem(item)
  }

  const handleItemDoubleClick = (item) => {
    if (item.type === 'folder') {
      setCurrentPath([...currentPath, item.name])
      setSelectedItem(null)
    } else if (item.type === 'project') {
      onOpenProject(item)
    }
  }

  const handleBackClick = () => {
    if (currentPath.length > 0) {
      setCurrentPath(currentPath.slice(0, -1))
      setSelectedItem(null)
    }
  }

  const getFileIcon = (item) => {
    if (item.type === 'folder') return '📁'
    if (item.type === 'project') return '📦'
    return '📄'
  }

  return (
    <div className="finder">
      <div className="finder-toolbar">
        <button 
          className="finder-back-button"
          onClick={handleBackClick}
          disabled={currentPath.length === 0}
        >
          ←
        </button>
        <div className="finder-path">
          <span className="path-item" onClick={() => setCurrentPath([])}>
            {fileSystem.name}
          </span>
          {currentPath.map((pathItem, index) => (
            <span key={index}>
              <span className="path-separator">/</span>
              <span 
                className="path-item"
                onClick={() => setCurrentPath(currentPath.slice(0, index + 1))}
              >
                {pathItem}
              </span>
            </span>
          ))}
        </div>
      </div>
      <div className="finder-content">
        <div className="finder-items">
          {currentFolder.children && currentFolder.children.map((item, index) => (
            <div
              key={index}
              className={`finder-item ${selectedItem === item ? 'selected' : ''}`}
              onClick={() => handleItemClick(item)}
              onDoubleClick={() => handleItemDoubleClick(item)}
            >
              <div className="finder-item-icon">{getFileIcon(item)}</div>
              <div className="finder-item-name">{item.name}</div>
            </div>
          ))}
        </div>
        {selectedItem && selectedItem.description && (
          <div className="finder-preview">
            <h3>{selectedItem.name}</h3>
            <p>{selectedItem.description}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Finder

import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FileText, BarChart3, FileBarChart, Settings, ChevronLeft} from 'lucide-react'

const items = [
  { label: 'Contracts', to: '/dashboard', icon: FileText },
  { label: 'Insights', to: '/dashboard?tab=insights', icon: BarChart3 },
  { label: 'Reports', to: '/dashboard?tab=reports', icon: FileBarChart },
  { label: 'Settings', to: '/dashboard?tab=settings', icon: Settings }
]

export default function Sidebar({ isOpen = false, onToggle }) {
  const loc = useLocation()
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Check if screen is mobile size
  useEffect(() => {
    const checkScreenSize = () => {
        if(window.innerWidth < 1024){
            setIsMobile(false)
        }
    }
    
    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)
    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  const toggleCollapse = () => {
    if (!isMobile) {
      setIsCollapsed(!isCollapsed)
      onToggle?.(!isCollapsed)
    }
  }

  const isActive = (itemTo) => {
    return loc.pathname + loc.search === itemTo
  }

  const sidebarWidth = isCollapsed && !isMobile ? 'w-16' : 'w-64'

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && isMobile && (
        <div 
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => onToggle?.(false)}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        top-0 left-0 h-screen z-50
        bg-white dark:bg-gray-900 
        border-r border-gray-200 dark:border-gray-700
        shadow-lg lg:shadow-none
        transition-all duration-300 ease-in-out
        ${isMobile 
          ? (isOpen ? 'ml-16 translate-x-0' : '-translate-x-full') 
          : 'translate-x-0'
        }
        ${sidebarWidth}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            {(!isCollapsed || isMobile) && (
              <div className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Contracts
              </div>
            )}
            
            {/* Desktop collapse button */}
            {!isMobile && (
              <button
                onClick={toggleCollapse}
                className="flex p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors duration-200"
              >
                <ChevronLeft className={`w-4 h-4 transition-transform duration-200 ${isCollapsed ? 'rotate-180' : ''}`} />
              </button>
            )}
        
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <div className="space-y-1">
              {items.map(item => {
                const Icon = item.icon
                const active = isActive(item.to)
                const showCollapsed = isCollapsed && !isMobile
                
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`
                      group relative flex items-center gap-3 px-3 py-2.5 rounded-lg 
                      font-medium transition-all duration-200
                      ${active 
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100'
                      }
                      ${showCollapsed ? 'justify-center' : ''}
                    `}
                    title={showCollapsed ? item.label : ''}
                    onClick={() => {
                      if (isMobile) {
                        onToggle?.(false)
                      }
                    }}
                  >
                    <Icon className={`
                      w-5 h-5 flex-shrink-0 transition-colors duration-200
                      ${active ? 'text-blue-600 dark:text-blue-400' : ''}
                    `} />
                    
                    {!showCollapsed && (
                      <span className="truncate">
                        {item.label}
                      </span>
                    )}
                    
                    {/* Active indicator */}
                    {active && !showCollapsed && (
                      <div className="absolute right-2 w-2 h-2 bg-blue-600 dark:bg-blue-400 rounded-full" />
                    )}
                    
                    {/* Tooltip for collapsed state */}
                    {showCollapsed && (
                      <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                        {item.label}
                      </div>
                    )}
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Footer */}
          {(!isCollapsed || isMobile) && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                Contract Management System
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
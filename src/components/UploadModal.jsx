import React, { useState } from 'react'
import { X, Upload, File, CheckCircle, AlertCircle, Loader2,CloudUpload} from 'lucide-react'

export default function UploadModal({ open, onClose }) {
  const [files, setFiles] = useState([])
  const [dragOver, setDragOver] = useState(false)

  if (!open) return null

  const handleFiles = (fileList) => {
    const arr = Array.from(fileList).map(f => ({ 
      file: f, 
      name: f.name, 
      size: f.size,
      status: 'Uploading',
      id: Math.random().toString(36).substring(7)
    }))
    setFiles(prev => [...prev, ...arr])
    
    arr.forEach((f) => {
      // simulate upload with realistic timing
      setTimeout(() => {
        setFiles(current => current.map(c => 
          c.id === f.id 
            ? { ...c, status: Math.random() < 0.9 ? 'Success' : 'Error' } 
            : c
        ))
      }, 1000 + Math.random() * 2000)
    })
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const onDragOver = (e) => {
    e.preventDefault()
    setDragOver(true)
  }

  const onDragLeave = (e) => {
    e.preventDefault()
    setDragOver(false)
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const removeFile = (id) => {
    setFiles(current => current.filter(f => f.id !== id))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Uploading':
        return 'text-blue-600 dark:text-blue-400'
      case 'Success':
        return 'text-green-600 dark:text-green-400'
      case 'Error':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Uploading':
        return <Loader2 className="w-4 h-4 animate-spin" />
      case 'Success':
        return <CheckCircle className="w-4 h-4" />
      case 'Error':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <File className="w-4 h-4" />
    }
  }

  const clearFiles = () => {
    setFiles([])
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
              Upload Files
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Upload your contract documents
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {/* Drop Zone */}
          <div 
            onDrop={onDrop} 
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={`
              relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300
              ${dragOver 
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700/50'
              }
            `}
          >
            <div className="flex flex-col items-center">
              <div className={`
                w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-300
                ${dragOver 
                  ? 'bg-blue-100 dark:bg-blue-900/30' 
                  : 'bg-gray-100 dark:bg-gray-700'
                }
              `}>
                <CloudUpload className={`
                  w-8 h-8 transition-colors duration-300
                  ${dragOver 
                    ? 'text-blue-600 dark:text-blue-400' 
                    : 'text-gray-400 dark:text-gray-500'
                  }
                `} />
              </div>
              
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                {dragOver ? 'Drop files here' : 'Drag & drop files here'}
              </h4>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                or
              </p>
              
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium cursor-pointer transition-colors duration-200 focus-within:ring-2 focus-within:ring-blue-500 focus-within:ring-offset-2">
                <Upload className="w-4 h-4" />
                Browse Files
                <input 
                  type="file" 
                  multiple 
                  className="sr-only" 
                  onChange={(e) => handleFiles(e.target.files)} 
                  accept=".pdf,.doc,.docx,.txt"
                />
              </label>
              
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
                Supported formats: PDF, DOC, DOCX, TXT
              </p>
            </div>
          </div>

          {/* Files List */}
          {files.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Files ({files.length})
                </h4>
                <button
                  onClick={clearFiles}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors duration-200"
                >
                  Clear all
                </button>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-600 max-h-64 overflow-y-auto">
                <div className="divide-y divide-gray-200 dark:divide-gray-600">
                  {files.map((f) => (
                    <div key={f.id} className="flex items-center gap-4 p-4 hover:bg-gray-100 dark:hover:bg-gray-600/50 transition-colors duration-200">
                      <div className={`flex-shrink-0 ${getStatusColor(f.status)}`}>
                        {getStatusIcon(f.status)}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 dark:text-gray-100 truncate">
                          {f.name}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 mt-1">
                          <span>{formatFileSize(f.size)}</span>
                          <span className={`font-medium ${getStatusColor(f.status)}`}>
                            {f.status}
                          </span>
                        </div>
                      </div>
                      
                      {f.status !== 'Uploading' && (
                        <button
                          onClick={() => removeFile(f.id)}
                          className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Empty State */}
          {files.length === 0 && (
            <div className="mt-8 text-center">
              <File className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">
                No files selected yet
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-4 p-6 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700 rounded-b-2xl">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {files.length > 0 && (
              <span>
                {files.filter(f => f.status === 'Success').length} of {files.length} files uploaded successfully
              </span>
            )}
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              disabled={files.some(f => f.status === 'Uploading')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors duration-200"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
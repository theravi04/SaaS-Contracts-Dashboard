import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import {ArrowLeft,FileText,Calendar,Users,AlertTriangle,CheckCircle,Clock,XCircle,Eye,X,Brain,Shield,Search,TrendingUp,Loader2,ExternalLink,Info,Zap} from 'lucide-react'

export default function ContractDetail() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [evidenceOpen, setEvidenceOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    setLoading(true)
    fetch('/contracts.json')
      .then(r => r.json())
      .then(list => {
        const item = list.find(c => c.id === id)
        if (!item) {
          const sample = {
            id: 'c1',
            name: 'MSA 2025',
            parties: 'Microsoft & ABC Corp',
            start: '2023-01-01',
            expiry: '2025-12-31',
            status: 'Active',
            risk: 'Medium',
            clauses: [
              { title: 'Termination', summary: '90 days notice period required for contract termination.', confidence: 0.82 },
              { title: 'Liability Cap', summary: 'Total liability limited to 12 months of service fees.', confidence: 0.87 },
              { title: 'Payment Terms', summary: 'Net 30 payment terms with 2% early payment discount.', confidence: 0.93 },
              { title: 'Intellectual Property', summary: 'All IP rights remain with respective parties.', confidence: 0.79 }
            ],
            insights: [
              { risk: 'High', message: 'Liability cap excludes data breach costs, creating potential exposure.' },
              { risk: 'Medium', message: 'Auto-renewal clause unless cancelled 60 days before expiry.' },
              { risk: 'Low', message: 'Standard termination notice period aligns with industry best practices.' }
            ],
            evidence: [
              { source: 'Section 12.2', snippet: "Total liability limited to 12 months' fees paid under this agreement.", relevance: 0.91 },
              { source: 'Section 8.1', snippet: 'Either party may terminate with 90 days written notice.', relevance: 0.88 },
              { source: 'Section 15.3', snippet: 'This agreement shall automatically renew for successive one-year terms.', relevance: 0.85 }
            ]
          }
          setData(sample)
        } else {
          const detail = { ...item,
            start: item.start || '2023-01-01',
            clauses: item.clauses || [],
            insights: item.insights || [],
            evidence: item.evidence || []
          }
          setData(detail)
        }
        setLoading(false)
      })
      .catch(err => { setError('Failed to load contract details'); setLoading(false) })
  }, [id])

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
      case 'expired':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
      case 'draft':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    }
  }

  const getRiskStyle = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400 border-red-200 dark:border-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400 border-green-200 dark:border-green-800'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400 border-gray-200 dark:border-gray-600'
    }
  }

  const getRiskIcon = (risk) => {
    switch (risk?.toLowerCase()) {
      case 'high':
        return <AlertTriangle className="w-4 h-4" />
      case 'medium':
        return <Clock className="w-4 h-4" />
      case 'low':
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Info className="w-4 h-4" />
    }
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.9) return 'text-green-600 dark:text-green-400'
    if (confidence >= 0.7) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
        <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar onMenuClick={() => setSidebarOpen(true)} />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Loading contract details...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
        <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar onMenuClick={() => setSidebarOpen(true)} />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <XCircle className="w-8 h-8 text-red-500 mx-auto mb-4" />
              <p className="text-red-600 dark:text-red-400">{error}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
        <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar onMenuClick={() => setSidebarOpen(true)} />
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-8 h-8 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400">Contract not found</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {/* Breadcrumb */}
          <div className="mb-6">
            <Link 
              to="/dashboard" 
              className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Contracts
            </Link>
          </div>

          {/* Header */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                      {data.name}
                    </h1>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-4">
                      <Users className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{data.parties}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Started: {data.start}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:text-right">
                <div className="flex flex-col gap-3">
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 block mb-1">Status</span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(data.status)}`}>
                      {data.status}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 block mb-1">Risk Level</span>
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getRiskStyle(data.risk)}`}>
                      {getRiskIcon(data.risk)}
                      {data.risk}
                    </span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 block mb-1">Expires</span>
                    <div className="flex items-center gap-1 text-gray-900 dark:text-gray-100 font-medium">
                      <Calendar className="w-4 h-4" />
                      {data.expiry}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
            {/* Clauses Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                    <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Key Clauses
                  </h3>
                  <span className="ml-auto bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full text-xs font-medium">
                    {data.clauses.length}
                  </span>
                </div>
              </div>
              
              <div className="p-6 max-h-96 overflow-y-auto">
                {data.clauses.length === 0 ? (
                  <div className="text-center py-8">
                    <Shield className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No clauses extracted</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {data.clauses.map((clause, i) => (
                      <div key={i} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                            {clause.title}
                          </h4>
                          <div className="flex items-center gap-1 text-xs">
                            <TrendingUp className="w-3 h-3" />
                            <span className={`font-medium ${getConfidenceColor(clause.confidence)}`}>
                              {(clause.confidence * 100).toFixed(0)}%
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                          {clause.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* AI Insights Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                    <Brain className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    AI Insights
                  </h3>
                  <span className="ml-auto bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full text-xs font-medium">
                    {data.insights.length}
                  </span>
                </div>
              </div>
              
              <div className="p-6 max-h-96 overflow-y-auto">
                {data.insights.length === 0 ? (
                  <div className="text-center py-8">
                    <Brain className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-500 dark:text-gray-400">No insights generated</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {data.insights.map((insight, idx) => (
                      <div key={idx} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-3">
                              <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getRiskStyle(insight.risk)}`}>
                                {getRiskIcon(insight.risk)}
                                {insight.risk} Risk
                              </span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                              {insight.message}
                            </p>
                          </div>
                          <button 
                            onClick={() => setEvidenceOpen(true)}
                            className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-xs font-medium transition-colors duration-200 flex-shrink-0"
                          >
                            <Eye className="w-3 h-3" />
                            Evidence
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Evidence Section */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Search className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Supporting Evidence
                </h3>
                <span className="ml-auto bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded-full text-xs font-medium">
                  {data.evidence.length}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              {data.evidence.length === 0 ? (
                <div className="text-center py-8">
                  <Search className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400">No evidence extracted</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {data.evidence.map((evidence, i) => (
                    <div key={i} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4 text-gray-400" />
                          <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                            {evidence.source}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <Zap className="w-3 h-3 text-green-500" />
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            {(evidence.relevance * 100).toFixed(0)}% relevance
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pl-6">
                        "{evidence.snippet}"
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Evidence Side Drawer */}
      {evidenceOpen && (
        <div className="fixed inset-0 z-50 lg:z-40">
          {/* Mobile Overlay */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setEvidenceOpen(false)}
          />
          
          {/* Drawer */}
          <div className="absolute right-0 top-0 bottom-0 w-full sm:w-96 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 shadow-2xl overflow-hidden flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <Search className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Evidence Details
                </h4>
              </div>
              <button
                onClick={() => setEvidenceOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {data.evidence.length === 0 ? (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
                    No Evidence Available
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    No supporting evidence has been extracted for this contract.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {data.evidence.map((evidence, i) => (
                    <div key={i} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="font-medium text-gray-900 dark:text-gray-100 text-sm">
                            {evidence.source}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs">
                          <Zap className="w-3 h-3 text-green-500" />
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            {(evidence.relevance * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                      <div className="bg-white dark:bg-gray-800 rounded p-3 border border-gray-200 dark:border-gray-600">
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed italic">
                          "{evidence.snippet}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
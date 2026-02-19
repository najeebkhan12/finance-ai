'use client'

import { useState, useCallback } from 'react'
import { Upload, FileText, Trash2, Search, Loader2 } from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'
import { cn } from '@/lib/utils'

interface Document {
  id: string
  filename: string
  file_type: string
  file_size: number
  created_at: string
  status: 'pending' | 'processing' | 'completed' | 'failed'
}

const mockDocuments: Document[] = [
  {
    id: '1',
    filename: 'AAPL_Annual_Report_2025.pdf',
    file_type: 'application/pdf',
    file_size: 2500000,
    created_at: '2026-02-15',
    status: 'completed',
  },
  {
    id: '2',
    filename: 'Investment_Strategies.docx',
    file_type: 'application/docx',
    file_size: 150000,
    created_at: '2026-02-14',
    status: 'completed',
  },
  {
    id: '3',
    filename: 'Market_Research_Q1.txt',
    file_type: 'text/plain',
    file_size: 45000,
    created_at: '2026-02-13',
    status: 'processing',
  },
]

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>(mockDocuments)
  const [isUploading, setIsUploading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files)
    }
  }, [])

  const handleFiles = async (files: FileList) => {
    setIsUploading(true)

    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      
      const newDoc: Document = {
        id: Date.now().toString() + i,
        filename: file.name,
        file_type: file.type,
        file_size: file.size,
        created_at: new Date().toISOString().split('T')[0],
        status: 'processing',
      }

      setDocuments((prev) => [newDoc, ...prev])

      // Simulate processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === newDoc.id ? { ...doc, status: 'completed' } : doc
        )
      )
    }

    setIsUploading(false)
  }

  const handleDelete = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id))
  }

  const filteredDocuments = documents.filter((doc) =>
    doc.filename.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Knowledge Base</h1>
        <Input
          placeholder="Search documents..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-64"
        />
      </div>

      <Card
        className={cn(
          'p-8 border-2 border-dashed transition-colors',
          dragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-zinc-200 dark:border-zinc-700'
        )}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="text-center">
          {isUploading ? (
            <div className="flex flex-col items-center">
              <Loader2 className="h-12 w-12 text-blue-500 animate-spin mb-4" />
              <p className="text-lg font-medium">Processing documents...</p>
              <p className="text-sm text-zinc-500">This may take a moment</p>
            </div>
          ) : (
            <>
              <Upload className="h-12 w-12 text-zinc-400 mx-auto mb-4" />
              <p className="text-lg font-medium mb-2">
                Drag and drop files here
              </p>
              <p className="text-sm text-zinc-500 mb-4">
                or click to browse your files
              </p>
              <input
                type="file"
                id="file-upload"
                className="hidden"
                multiple
                accept=".pdf,.txt,.doc,.docx"
                onChange={(e) => e.target.files && handleFiles(e.target.files)}
              />
              <Button asChild>
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Files
                </label>
              </Button>
              <p className="text-xs text-zinc-400 mt-4">
                Supported: PDF, TXT, DOC, DOCX (Max 10MB)
              </p>
            </>
          )}
        </div>
      </Card>

      <div className="space-y-2">
        {filteredDocuments.length === 0 ? (
          <Card className="p-8 text-center">
            <FileText className="h-12 w-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-500">No documents found</p>
          </Card>
        ) : (
          filteredDocuments.map((doc) => (
            <Card
              key={doc.id}
              className="p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                  <FileText className="h-6 w-6 text-zinc-500" />
                </div>
                <div>
                  <p className="font-medium">{doc.filename}</p>
                  <div className="flex items-center gap-2 text-sm text-zinc-500">
                    <span>{formatFileSize(doc.file_size)}</span>
                    <span>•</span>
                    <span>{doc.created_at}</span>
                    <span>•</span>
                    <span
                      className={cn(
                        'capitalize',
                        doc.status === 'completed' && 'text-green-600 dark:text-green-400',
                        doc.status === 'processing' && 'text-yellow-600 dark:text-yellow-400',
                        doc.status === 'failed' && 'text-red-600 dark:text-red-400'
                      )}
                    >
                      {doc.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => handleDelete(doc.id)}>
                  <Trash2 className="h-4 w-4 text-zinc-400" />
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>

      <Card className="p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
        <p className="text-sm text-blue-700 dark:text-blue-300">
          <strong>How it works:</strong> Upload documents to create a knowledge base. 
          The AI will use these documents to provide more accurate and contextual responses 
          when you ask questions related to their content.
        </p>
      </Card>
    </div>
  )
}

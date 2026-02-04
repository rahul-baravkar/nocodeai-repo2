import React from 'react'
import { Copy } from 'lucide-react'

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

import CreateEmbeddingModelButton from './create-embedding-model-button'
import DeleteEmbeddingModelButton from './delete-embedding-model-button'

const EmbeddingModelTable = ({ data = [] }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="w-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            🧠 Embedding Model Configurations
          </h2>
          <p className="text-muted-foreground">
            Manage your embedding model credentials and settings
          </p>
        </div>
        <CreateEmbeddingModelButton />
      </div>

      {/* Table */}
      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 border-b-2">
              <TableHead className="border-r">Name</TableHead>
              <TableHead className="border-r text-center">Provider</TableHead>
              <TableHead className="border-r text-center">Model</TableHead>
              <TableHead className="border-r text-center">Dmensions</TableHead>
              <TableHead className="border-r text-center">Status</TableHead>
              <TableHead className="text-right">Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {data.length > 0 ? (
              data.map((model, index) => (
                <TableRow
                  key={model.id}
                  className={`hover:bg-muted/50 ${
                    index !== data.length - 1 ? 'border-b' : ''
                  }`}
                >
                  {/* Name */}
                  <TableCell className="border-r font-medium">
                    <div className="flex flex-col">
                      <span>{model.name}</span>
                      <span className="text-xs text-muted-foreground">
                        ID: {model.id}
                      </span>
                    </div>
                  </TableCell>

                  {/* Provider */}
                  <TableCell className="border-r text-center">
                    <Badge variant="outline" className="capitalize">
                      {model.provider}
                    </Badge>
                  </TableCell>

                  {/* Model Name */}
                  <TableCell className="border-r text-center">
                    <code className="text-xs bg-muted px-2 py-1 rounded">
                      {model.modelName}
                    </code>
                  </TableCell>

                  {/* Dimensions */}
                  <TableCell className="border-r text-center">
                    {model.dimensions}
                  </TableCell>

                  {/* Status */}
                  <TableCell className="border-r text-center">
                    <Badge
                      className={
                        model.status === 'active'
                          ? 'bg-green-500 hover:bg-green-500 text-white'
                          : 'bg-red-500 hover:bg-red-500 text-white'
                      }
                    >
                      {model.status === 'active' ? '✓' : '•'}{' '}
                      {model.status.toUpperCase()}
                    </Badge>
                  </TableCell>

                  {/* Created At */}
                  <TableCell className="border-r text-sm text-muted-foreground">
                    {formatDate(model.createdAt)}
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        title="Copy ID"
                        onClick={() => handleCopy(model.id)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>

                      <DeleteEmbeddingModelButton embeddingModelId={model.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center py-10 text-muted-foreground"
                >
                  No embedding model configurations found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default EmbeddingModelTable

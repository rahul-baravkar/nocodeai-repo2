import React from 'react'
import { Copy, Eye, Pencil, Trash2 } from 'lucide-react'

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

import CreateAIModelButton from './create-ai-model-button'
import DeleteAIModelButton from './delete-ai-model-button'

const ModelConfigTable = ({ data }) => {
  // Format date helper
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  // Copy to clipboard
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    console.log('Copied:', text)
  }

  return (
    <div className="w-full space-y-4">
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">
            🤖 Model Configurations
          </h2>
          <p className="text-muted-foreground">
            Manage your AI model configurations and settings
          </p>
        </div>
        <CreateAIModelButton />
      </div>

      {/* Table Container with Shadow and Border */}
      <div className="rounded-lg border bg-card shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 border-b-2">
              <TableHead className="font-semibold border-r">Name</TableHead>
              <TableHead className="font-semibold border-r text-center">
                Provider
              </TableHead>
              <TableHead className="font-semibold border-r text-center">
                Model
              </TableHead>
              <TableHead className="font-semibold border-r text-center">
                Status
              </TableHead>
              <TableHead className="font-semibold border-r text-center">
                Temperature
              </TableHead>
              <TableHead className="font-semibold border-r text-center">
                Max Tokens
              </TableHead>
              <TableHead className="font-semibold border-r">
                Created At
              </TableHead>
              <TableHead className="text-right font-semibold">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data && data.length > 0 ? (
              data.map((model, index) => (
                <TableRow
                  key={model.id}
                  className={`hover:bg-muted/50 transition-colors ${
                    index !== data.length - 1 ? 'border-b' : ''
                  }`}
                >
                  {/* Name */}
                  <TableCell className="font-medium border-r">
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
                    <code className="text-xs bg-muted px-2 py-1 rounded ">
                      {model.modelName}
                    </code>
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

                  {/* Temperature */}
                  <TableCell className="border-r">
                    <div className="flex items-center justify-center gap-2">
                      {model.temperature}
                    </div>
                  </TableCell>

                  {/* Max Tokens */}
                  <TableCell className="border-r">
                    <div className="flex items-center justify-center gap-2">
                      {model.maxTokens.toLocaleString()}
                    </div>
                  </TableCell>

                  {/* Created At */}
                  <TableCell className="text-sm text-muted-foreground border-r">
                    {formatDate(model.createdAt)}
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleCopy(model.id)}
                        title="Copy ID"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>

                      <DeleteAIModelButton aiModelId={model.id} />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="text-center py-8 text-muted-foreground"
                >
                  No model configurations found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default ModelConfigTable

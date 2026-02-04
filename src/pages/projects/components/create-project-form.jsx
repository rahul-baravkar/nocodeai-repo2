import { z } from 'zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCreateProject } from '@/apis'
import { Spinner } from '@/components/ui/spinner'

export const createProjectSchema = z.object({
  name: z
    .string()
    .min(3, 'Project name must be at least 3 characters')
    .max(100, 'Project name must not exceed 100 characters'),

  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must not exceed 500 characters'),

  aiPersona: z.string().min(3, 'AI persona must be at least 3 characters'),

  tags: z.array(z.string().min(1)).min(1, 'At least one tag is required'),
})

const CreateProjectForm = ({ refetchProjectList }) => {
  const { createProject, isLoading } = useCreateProject({
    onSuccess: () => {
      refetchProjectList()
    },
  })
  const [tagInput, setTagInput] = useState('')

  const form = useForm({
    resolver: zodResolver(createProjectSchema),
    defaultValues: {
      name: '',
      description: '',
      aiPersona: '',
      tags: [],
    },
  })

  const { control, handleSubmit, setValue, watch } = form
  const tags = watch('tags')

  const onSubmit = (data) => {
    createProject({ data })
  }

  const addTag = () => {
    if (!tagInput.trim()) return

    setValue('tags', [...tags, tagInput.trim()])
    setTagInput('')
  }

  const removeTag = (index) => {
    setValue(
      'tags',
      tags.filter((_, i) => i !== index)
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Project Name */}
        <FormField
          control={control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Name</FormLabel>
              <FormControl>
                <Input placeholder="My Project" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Description */}
        <FormField
          control={control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the purpose and scope of this project"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* AI Persona */}
        <FormField
          control={control}
          name="aiPersona"
          render={({ field }) => (
            <FormItem>
              <FormLabel>AI Persona</FormLabel>
              <FormControl>
                <Input placeholder="helpful assistant" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Tags */}
        <FormItem>
          <FormLabel>Tags</FormLabel>
          <div className="flex gap-2">
            <Input
              placeholder="Add a tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addTag()
                }
              }}
            />
            <Button type="button" variant="secondary" onClick={addTag}>
              Add
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer"
                onClick={() => removeTag(index)}
              >
                {tag} ×
              </Badge>
            ))}
          </div>

          <FormMessage />
        </FormItem>

        {/* Submit */}
        <Button type="submit" className="w-full">
          {isLoading && <Spinner />} Create Project
        </Button>
      </form>
    </Form>
  )
}

export default CreateProjectForm

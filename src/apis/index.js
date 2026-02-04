// ********** AUTH APIS **********
import useLogin from './auth/use-login'
import useRegister from './auth/use-register'

export { useLogin, useRegister }

// ********** PROJECT APIS **********
import useGetProject from './project/use-get-project'
import useCreateProject from './project/use-create-project'
import useDeleteProject from './project/use-delete-project'
import useUpdateProject from './project/use-update-project'
import useGetProjectList from './project/use-get-project-list'

export {
  useGetProject,
  useCreateProject,
  useDeleteProject,
  useUpdateProject,
  useGetProjectList,
}

// ********** ORGANIZATION APIS **********
import useCreateOrganization from './organization/use-create-organization'

export { useCreateOrganization }

// ********** AI MODEL APIS **********
import useGetAIModel from './ai-model/use-get-ai-model'
import useCreateAIModel from './ai-model/use-create-ai-model'
import useDeleteAIModel from './ai-model/use-delete-ai-model'
import useUpdateAIModel from './ai-model/use-update-ai-model'
import useGetAIModelList from './ai-model/use-get-ai-model-list'

// ********** Embedding MODEL APIS **********

import useCreateEmbeddingModel from './embedding-model/use-create-embedding-model'
import useGetEmbeddingModel from './embedding-model/use-get-embedding-model'
import useDeleteEmbeddingModel from './embedding-model/use-delete-embedding-model'
import useGetEmbeddingModelList from './embedding-model/use-get-embedding-model-list'
import useUpdateEmbeddingModel from './embedding-model/use-update-embedding-mode'

export {
  useGetAIModel,
  useCreateAIModel,
  useDeleteAIModel,
  useUpdateAIModel,
  useGetAIModelList,
  useCreateEmbeddingModel,
  useGetEmbeddingModel,
  useDeleteEmbeddingModel,
  useGetEmbeddingModelList,
  useUpdateEmbeddingModel


  
}

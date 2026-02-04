// *************** APP PAGES ***************
import HomePage from './home'
import AppLayout from './layout'
export { AppLayout, HomePage }

// *************** AUTH PAGES ***************
import SignInPage from './auth/sign-in'
import SignUpPage from './auth/sign-up'
import AuthLayout from './auth/layout'
export { AuthLayout, SignInPage, SignUpPage }

// *************** PROJECT PAGES ***************
import ProjectDetailsPage from './projects/details'
import ProjectLayout from './projects/layout'
export { ProjectLayout, ProjectDetailsPage }

// *************** SINGLE PROJECT PAGES *************
import SingleProjectLayout from './projects/single-project/layout'
import ProjectAIModelsPage from './projects/single-project/ai-models'
import ProjectDataSourcesPage from './projects/single-project/data-sources'
import ProjectEmbeddingModelPage from './projects/single-project/embedding-models'
export { SingleProjectLayout, ProjectAIModelsPage, ProjectDataSourcesPage , ProjectEmbeddingModelPage }

// *************** NOT FOUND PAGES ***************
import NotFoundPage from './not-found'
export { NotFoundPage }




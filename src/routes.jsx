import { BrowserRouter, Routes, Route } from 'react-router'

import {
  AppLayout,
  AuthLayout,
  ProjectLayout,
  SingleProjectLayout,
} from './pages'
import {
  HomePage,
  NotFoundPage,
  SignInPage,
  SignUpPage,
  ProjectDetailsPage,
  ProjectAIModelsPage,
  ProjectDataSourcesPage,
  ProjectEmbeddingModelPage,
} from './pages'

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/">
          <Route element={<AppLayout />}>
            <Route path="auth" element={<AuthLayout />}>
              <Route path="sign-in" element={<SignInPage />} />
              <Route path="sign-up" element={<SignUpPage />} />
            </Route>
            <Route index element={<HomePage />} />
          </Route>

          <Route path="projects" element={<ProjectLayout />}>
            <Route path="details" element={<ProjectDetailsPage />} />
            <Route path=":projectId" element={<SingleProjectLayout />}>
              <Route path="ai-models" element={<ProjectAIModelsPage />} />
              <Route path="data-sources" element={<ProjectDataSourcesPage />} />
              <Route path="details" element={<ProjectDetailsPage />} />
              <Route
                path="embedding-model"
                element={<ProjectEmbeddingModelPage />}
              />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes

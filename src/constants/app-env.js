const appEnv = {
  NODE_ENV: import.meta.env.VITE_NODE_ENV,

  APP_NAME: import.meta.env.VITE_APP_NAME,
  APP_LOGO: import.meta.env.VITE_APP_LOGO,
  APP_FAVICON_LOGO: import.meta.env.VITE_APP_FAVICON_LOGO,

  BACKEND_URL: import.meta.env.VITE_BACKEND_URL,
}

export const SERVICE_BASE_URLS = {
  accountURL: `${appEnv.BACKEND_URL}:8899/api/v1`,
  projectURL: `${appEnv.BACKEND_URL}:8900/api/v1`,
  dataURL: `${appEnv.BACKEND_URL}:8901/api/v1`,
  enterpriceAgentOrcEnginURL: `${appEnv.BACKEND_URL}:8892/api/v1`,
}

export default appEnv

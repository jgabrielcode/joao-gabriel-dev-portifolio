import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/joao-gabriel-dev-portifolio/", // coloque exatamente o nome do seu repositório
  plugins: [react()],
})

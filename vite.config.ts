import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { contentDir, contentFiles, loadContent } from './scripts/content'

const moduleId = '\0virtual:content'

/** Đọc thư mục content/ lúc build, nên trang không phải tải thêm bộ đọc Markdown. */
function content(): Plugin {
  let drafts = false
  return {
    name: 'content',
    configResolved(config) {
      drafts = config.command === 'serve'
    },
    resolveId(id) {
      return id === 'virtual:content' ? moduleId : undefined
    },
    load(id) {
      if (id !== moduleId) return
      for (const file of contentFiles()) this.addWatchFile(file)
      return `export default ${JSON.stringify(loadContent({ drafts }))}`
    },
    configureServer(server) {
      const reload = (file: string) => {
        if (!file.startsWith(contentDir)) return
        const { moduleGraph, hot } = server.environments.client
        const module = moduleGraph.getModuleById(moduleId)
        if (module) moduleGraph.invalidateModule(module)
        hot.send({ type: 'full-reload' })
      }
      server.watcher.on('add', reload).on('unlink', reload)
    },
  }
}

export default defineConfig({
  // Đường dẫn tương đối để chạy được trên GitHub Pages.
  base: './',
  plugins: [react(), content()],
})

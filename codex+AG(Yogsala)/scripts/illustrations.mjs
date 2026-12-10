import { createServer } from 'vite'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { writeFile } from 'node:fs/promises'
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})
try {
  const art = await server.ssrLoadModule('/src/components/Art.jsx')
  for (const [component, name] of [
    ['Garland', 'garland'],
    ['Mandala', 'mandala'],
    ['Botanical', 'botanical'],
  ]) {
    let svg = renderToStaticMarkup(React.createElement(art[component]))
      .replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')
      .replaceAll('currentColor', '#a8753e')
    await writeFile('public/images/' + name + '.svg', svg)
  }
} finally {
  await server.close()
}

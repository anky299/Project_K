// Make the full English page readable while the interactive app and local fonts load.
import { createServer } from 'vite'
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
})
try {
  const { render } = await server.ssrLoadModule('/src/prerender.jsx')
  let html = await readFile('dist/index.html', 'utf8')
  const studioMarkup = await render('/programs')
  const studioHtml = html.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + studioMarkup + '</div>',
  )
  const studioTitle = 'The Studio | Yogsala by Khusi'
  const studioDesc =
    'Explore 29 yoga programs by goal, style or stage of life. Find a class online or in Jalandhar and choose a time with Khusi.'
  const page = studioHtml
    .replace(/<title>.*?<\/title>/, '<title>' + studioTitle + '</title>')
    .replace(
      /(<meta (?:name="description"|property="og:description") content=")[^"]*/g,
      '$1' + studioDesc,
    )
    .replace(/(<meta property="og:title" content=")[^"]*/, '$1' + studioTitle)
  await mkdir('dist/programs', { recursive: true })
  const cssFiles=await readdir('dist/assets')
  const studioCss=cssFiles.find(f=>/^Studio-.*\.css$/.test(f))
  await writeFile('dist/programs/index.html',page.replace('</head>', '<link rel="stylesheet" href="/assets/'+studioCss+'"></head>'))
  const markup = await render()
  html = html.replace(
    '<div id="root"></div>',
    () => '<div id="root">' + markup + '</div>',
  )
  const stylesheet = html.match(
    /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/,
  )
  if (stylesheet) {
    const css = await readFile('dist' + stylesheet[1], 'utf8')
    html = html.replace(stylesheet[0], () => '<style>' + css + '</style>')
  }
  // Reserve the complete layout before the browser follows a deep section link.
  const belowCss = cssFiles.find(file => /^BelowSections-.*\.css$/.test(file))
  if (belowCss) html = html.replace('</head>', '<link rel="stylesheet" href="/assets/'+belowCss+'"></head>')
  await writeFile('dist/index.html', html)
} finally {
  await server.close()
}

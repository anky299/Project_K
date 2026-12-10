import React from 'react'
import { StaticRouter } from 'react-router-dom/server'
import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { LangProvider } from './utils/lang'
import App from './App'
export function render(path = '/') {
  return new Promise((resolve, reject) => {
    const output = new PassThrough(),
      chunks = []
    output.on('data', (c) => chunks.push(c))
    output.on('end', () => resolve(Buffer.concat(chunks).toString()))
    output.on('error', reject)
    const stream = renderToPipeableStream(
      <LangProvider>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </LangProvider>,
      {
        onAllReady() {
          stream.pipe(output)
        },
        onError: reject,
      },
    )
  })
}

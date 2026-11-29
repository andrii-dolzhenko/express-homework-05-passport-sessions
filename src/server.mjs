import { app } from './app.mjs'

const PORT = 3000
const server = app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
  console.log(`\nRoutes:
  GET                 /
  GET, POST           /users, /articles
  GET, PUT, DELETE    /users/:userId, /articles/:articleId
  POST                /users/strict, /articles/strict
  GET, DELETE         /session
  GET                 /demo, /demo/icon
  GET, POST           /theme
  POST                /auth/register, /auth/login, /auth/logout
  GET                 /auth/me (Passport session)
  GET                 /protected (Passport-protected)
  GET                 /favicon.ico, /assets/...`)
})

export { server, app }

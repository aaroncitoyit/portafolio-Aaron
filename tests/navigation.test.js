import assert from "node:assert/strict"
import test from "node:test"
import { getSectionId, navigation, routes } from "../src/data/navigation.js"

test("cada ruta identifica una sección y usa una dirección limpia", () => {
  assert.equal(new Set(Object.values(routes)).size, Object.keys(routes).length)

  for (const [section, path] of Object.entries(routes)) {
    assert.match(path, /^\/[a-z0-9/-]*$/)
    assert.equal(getSectionId(path), section)
  }
})

test("los enlaces del menú apuntan a rutas conocidas", () => {
  for (const { to } of navigation) assert.ok(getSectionId(to))
})

test("admite barras finales y detecta rutas desconocidas", () => {
  assert.equal(getSectionId("/proyectos/"), "projects")
  assert.equal(getSectionId("/desconocida"), undefined)
})

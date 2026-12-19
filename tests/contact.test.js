import assert from "node:assert/strict"
import test from "node:test"
import { createGmailComposeUrl } from "../src/lib/contact.js"

test("el enlace de Gmail incluye el destinatario y el asunto codificados", () => {
  const url = new URL(createGmailComposeUrl("contacto@example.com", "Oportunidad de desarrollo para José"))

  assert.equal(url.origin, "https://mail.google.com")
  assert.equal(url.searchParams.get("view"), "cm")
  assert.equal(url.searchParams.get("to"), "contacto@example.com")
  assert.equal(url.searchParams.get("su"), "Oportunidad de desarrollo para José")
})

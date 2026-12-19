export function createGmailComposeUrl(recipient, subject) {
  const url = new URL("https://mail.google.com/mail/")
  url.search = new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: subject }).toString()
  return url.toString()
}

// curl -fsSL https://naxlang.org/install | bash
//
// INSTALL.sh of the master branch, fetched again after 5 minutes. While GitHub
// does not answer, the last copy is served.
export async function GET() {
  const response = await fetch('https://raw.githubusercontent.com/naxlang/nax/master/INSTALL.sh', {
    next: { revalidate: 300 },
  })
  if (!response.ok) {
    return new Response('INSTALL.sh is not available, please try again\n', { status: 502 })
  }
  return new Response(await response.text(), {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  })
}

document.querySelector('button').onclick = async () => {
  const { default: katex } = await import('katex')
  document.querySelector('output').innerHTML = katex.renderToString('x^2')
}

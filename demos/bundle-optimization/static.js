import katex from 'katex'

document.querySelector('button').onclick = async () => {
  document.querySelector('output').innerHTML = katex.renderToString('x^2')
}

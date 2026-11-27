// ===========================================================================
// _middleware.js - FG Car Oficina Funilaria e Pintura
// ---------------------------------------------------------------------------
// Duas responsabilidades, nesta ordem:
//
// 1) CONSOLIDACAO DE HOST: www.funilariaosasco.com.br -> https://funilariaosasco.com.br
//    Regra estrita: so o host exato "www.funilariaosasco.com.br" e afetado.
//    localhost, 127.0.0.1, *.pages.dev (preview/branch) e qualquer outro host
//    passam intactos. O redirecionamento ja sai com a rota limpa, entao
//    www/sobre.html chega ao apex em UM salto (sem cadeia).
//
// 2) URLs LIMPAS: toda URL com ".html" ou com barra final responde 301 para a
//    rota limpa, mantendo query string e o mesmo host. O rewrite interno segue
//    transparente (context.next() serve o arquivo estatico correspondente).
//
// 3) ARQUIVOS INTERNOS: documentacao, templates, scripts, artigos em .md e
//    masters de imagem nao sao ativos publicos e respondem 404. O Cloudflare
//    Pages nao aplica o .assetsignore no deploy estatico (ele vale para
//    Workers Static Assets), por isso a protecao efetiva vem daqui.
//    O .assetsignore continua no repositorio como documentacao e como defesa
//    para uma eventual migracao para Workers.
//
// Por que o item 2 existe: o Cloudflare Pages responde 308 por conta propria
// quando encontra o arquivo .html, e essa normalizacao acontece ANTES das
// regras do _redirects. O middleware roda antes do asset e entrega o 301.
//
// Sem dependencias externas. Requisicoes que nao sao GET/HEAD seguem direto.
// ===========================================================================

const APEX_ORIGIN = 'https://funilariaosasco.com.br';
const WWW_HOST = 'www.funilariaosasco.com.br';

function redirecionar(location) {
  return new Response(null, {
    status: 301,
    headers: {
      'Location': location,
      'Cache-Control': 'public, max-age=3600',
    },
  });
}

// /sobre.html -> /sobre · /sobre/ -> /sobre · /index(.html|/) -> / · / -> /
function caminhoLimpo(pathname) {
  let destino = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

  if (destino.endsWith('.html')) {
    destino = destino.slice(0, -'.html'.length);
  }

  if (destino === '/index' || destino === '') {
    destino = '/';
  }

  return destino;
}

// Arquivos que nunca devem ser servidos como ativo publico.
// Regra por extensao + excecoes explicitas do que E publico.
const PUBLICOS_JS = new Set(['/script.js', '/analytics.js']);
const PUBLICOS_MEDIA = new Set(['/images/logo-fgcar.png', '/images/og-funilaria-pintura-osasco.jpg', '/favicon.png']);

function extensao(nome) {
  const ponto = nome.lastIndexOf('.');
  return ponto > 0 ? nome.slice(ponto).toLowerCase() : '';
}

function ehArquivoInterno(pathname) {
  const nome = pathname.slice(pathname.lastIndexOf('/') + 1);
  if (!nome) return false;

  // Arquivos de verificacao de dominio e padroes abertos seguem publicos
  if (pathname.startsWith('/.well-known/')) return false;

  if (pathname.startsWith('/artigos/') || pathname.startsWith('/scripts/') ||
      pathname.startsWith('/functions/') || pathname.startsWith('/scratch/')) {
    return true;
  }

  if (nome.startsWith('template-')) return true;
  if (nome.startsWith('_') || nome.startsWith('.')) return true;

  const ext = extensao(nome);

  if (ext === '.md' || ext === '.py' || ext === '.pyc' || ext === '.mjs' ||
      ext === '.docx' || ext === '.map' || ext === '.log' || ext === '.tmp') {
    return true;
  }

  // .txt na raiz e publico (robots.txt, llms.txt, llms-full.txt, verificacoes);
  // dentro de pastas, e material interno.
  if (ext === '.txt') return pathname.split('/').filter(Boolean).length > 1;
  if (ext === '.js') return !PUBLICOS_JS.has(pathname);

  // Midia: somente capas WebP, versoes OG 1200x630, logo e imagens ja publicadas.
  if (ext === '.jpg' || ext === '.jpeg') {
    return !(PUBLICOS_MEDIA.has(pathname) || nome.endsWith('-og.jpg'));
  }
  if (ext === '.png') {
    return !PUBLICOS_MEDIA.has(pathname);
  }

  return false;
}

function naoEncontrado() {
  return new Response('404 - pagina nao encontrada', {
    status: 404,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      'Cache-Control': 'public, max-age=300',
    },
  });
}

export async function onRequest(context) {
  const { request, next } = context;

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return next();
  }

  const url = new URL(request.url);
  const host = url.hostname.toLowerCase();
  const destino = caminhoLimpo(url.pathname);

  // 3) Arquivos internos (docs, templates, scripts, masters de midia) -> 404
  if (ehArquivoInterno(destino)) {
    return naoEncontrado();
  }

  // 1) www -> apex, ja na rota final (um unico salto)
  if (host === WWW_HOST) {
    return redirecionar(APEX_ORIGIN + destino + url.search);
  }

  // 2) .html e barra final -> rota limpa no mesmo host
  if (destino !== url.pathname) {
    return redirecionar(destino + url.search);
  }

  return next();
}


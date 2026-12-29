# PROGRESS — FG Car Oficina Funilaria e Pintura

> Registro cronológico de implementações, decisões e pendências do projeto.
> **Atualize este arquivo ao final de cada entrega relevante.**
> Última atualização: **29/12/2026**.

---

## 1. Status atual

| Área | Situação |
|---|---|
| Site institucional + blog | ✅ Publicado em produção (Cloudflare Pages) |
| SEO on-page (title, description, canonical, OG) | ✅ Padronizado nos artigos e com OG exclusiva em serviços e artigos (27/11/2026) |
| Schema.org (AutoBodyShop, BlogPosting, FAQ, Breadcrumb) | ✅ Implementado |
| GEO/AEO (`llms.txt`, `llms-full.txt`, bots de IA liberados) | ✅ Implementado |
| Captura de leads (lead gate + Worker central + Google Sheets) | ✅ Em produção |
| Conteúdo do blog | 🔄 Em expansão (pauta prioritária em `PLANO_CONTEUDO_BLOG_FGCAR.md`) |
| Governança de projeto (cline rules, context, progress, templates) | ✅ Criada em 02/11/2026 |
| Analytics (GA4 `G-716HE8LM4J` + Consent Mode v2 + filtro interno) | ✅ Instalado em 17/11/2026 |

---

## 2. Histórico de implementações

### Fase 1 — Base do site (fundação)
- Estrutura estática completa: home, 6 páginas de serviço, 5 categorias de blog e páginas institucionais (sobre, contato, política de privacidade, termos de uso).
- `style.css` com design system próprio (fundo escuro automotivo, tokens de cor, tipografia e componentes responsivos).
- `script.js` com lead gate de WhatsApp, máscara de telefone, captura de UTMs/origem GMN e armazenamento local (`fg_leads`).
- Header sticky, menu mobile drawer, barra de anúncio, subbar mobile e mega rodapé.
- `robots.txt` com liberação explícita para bots de IA e bloqueio de `/painel-leads`.

### Fase 2 — SEO técnico e GEO
- `sitemap.xml` com as URLs publicadas.
- `llms.txt` e `llms-full.txt` com NAP canônico e dossiê técnico.
- Schema `AutoBodyShop` na home e `BlogPosting` nos artigos.
- `_redirects` (www → sem-www e `pages.dev` → domínio oficial) e `_headers` (`noindex` apenas no domínio provisório).
- Renomeação de imagens com espaços/acentos para hífens e correção de referências em 9 HTMLs (commit `482eec2`).

### Fase 3 — Padronização de metadados e imagens (26/10/2026)
- `og:image` corrigido: de `.webp` com `%20` para **JPG 1200×630** (`images/og-funilaria-pintura-osasco.jpg`), aplicado em 16 HTMLs + schema da home, com `og:image:width/height/type` (commits `c0285d0` e `e444fc0`).
- `@OnlyCurrentDoc` commitado no `GOOGLE-APPS-SCRIPT-CRM.js`.
- Repositório limpo: `Imagens-GMN-Geotag/`, `artigos/*.html` antigos e `*.docx` retirados do versionamento/deploy (mantidos no disco).
- Criado `.assetsignore` e atualizado `.gitignore`.
- CRM/leads preservados integralmente.

### Fase 4 — Expansão de conteúdo (31/10 a 02/11/2026)
- Concluído o plano mestre de conteúdo (`PLANO_CONTEUDO_BLOG_FGCAR.md`): inventário, clusters e convenções.
- Publicados novos artigos, entre eles:
  - "Minha Porta Não Fecha — Pode Ser Batida Estrutural?" (`porta-nao-fecha-batida-estrutural.html`) — commits `caae282` e `5f65da4` (imagem hero).
  - "Conserto após Batida: Passo a Passo Completo" (`conserto-apos-batida-passo-a-passo-completo.html`) — commits `8625ccb` e `1ac3727`, com ajustes de breadcrumb/cabeçalho (`9fa1ac4`).
  - Correção de acentuação em `title`/`og:title` (commit `7bf231c`).
- Correções de layout em artigos (breadcrumb, cabeçalho, CTA final e links do cluster).

### Fase 5 — Governança e padronização (02/11/2026)
- Criado `.clineignore` para reduzir leitura de mídia pesada e artefatos locais.
- Criado `.clinerules` com diretrizes de estrutura semântica, CTAs/WhatsApp, CSS, SEO e deploy.
- Criado `PROJECT_CONTEXT.md` (visão geral, público, paleta, navegação, NAP).
- Criado `PROGRESS.md` (este arquivo).
- Criado `template-post-padrao.html`: base limpa de artigo com head SEO/OpenGraph, banner em 2 colunas, conteúdo + sidebar alinhada e rodapé.

### Fase 6 — Consolidação de skills, templates e auditores locais (02/11/2026)
- `.clinerules` reescrito consolidando `blog_fgcar_automotivo`, `manual_escaneabilidade_copywriting`,
  `geo-fundamentals`, `seo-fundamentals` e a regra de metadados com Takeaway:
  - 8 metadados obrigatórios em comentário HTML (Takeaway como 8º item);
  - barra de autoria azul `#f0f9ff` / `#0284c7` abaixo do H2, datas sem parênteses;
  - 2 imagens 16:9 com legenda centralizada em itálico;
  - parágrafos de 2–3 frases e link âncora `funilaria em Osasco` → home;
  - proibição de jargões técnicos visíveis (Query Fan-out, RAG, GEO, SERP...);
  - cabeçalho sticky limpo, sem barra superior, sem telefone no topo e sem botão flutuante;
  - CTA final para envio de fotos no WhatsApp com endereço físico completo;
  - seções novas: 10 (Templates) e 11 (Auditores locais).
- `template-post-padrao.html`, `template-post-cuidados-e-prevencao.html` e
  `template-post-restauracao-de-veiculos.html` atualizados: banner em coluna única com
  `H1 > H2.subtitulo-banner > barra de autoria`, capa 16:9 (`1280×720`, eager) após a autoria,
  imagem técnica 16:9 no meio do post, legendas em itálico, respiro pós-banner, âncora da home
  e CTA final com endereço + CEP. `.top-announcement` removido dos templates.
- `template-artigo.html` marcado como **descontinuado** (referência histórica), com a barra superior
  removida, capa em `loading="eager"` e CEP no CTA final.
- Criados os auditores locais `scripts/seo_checker.py` e `scripts/geo_checker.py` (pt-BR, somente leitura),
  com proteção contra pixels 1×1 no `seo_checker.py` e filtros para pular templates, `painel-leads.html`,
  `artigos/` e mídia.
- `.gitignore`, `.assetsignore` e `.clineignore` agora ignoram `scripts/`, `*.py`, `*.pyc` e `__pycache__/`.
- Diagnóstico inicial (45 páginas publicadas): SEO 56/100 e GEO 78% — nenhuma página ou artigo publicado
  foi alterado nesta fase.

### Fase 6 — Home reforçada: triagem, comparativo e rotas (04/11/2026)
- **Credibilidade:** removidas promessas absolutas ("garantia total", "retém 100% das impurezas",
  "economia de até 70%", "acertar 100% o tom").
- **Novo bloco `#triagem-fotos`:** guia de 5 fotos para orçamento via WhatsApp, entre `#como-funciona`
  e `#diferenciais`, com CTA de mensagem pré-preenchida.
- **Novo comparativo `#comparativo-pdr-repintura`:** tabela de 9 critérios dentro de `#servicos`,
  reutilizando `.service-table` / `.service-table-wrap` / `.highlight-col`.
- **Rotas regionais `#como-chegar`:** acesso por Av. dos Autonomistas, Castelo Branco/Rodoanel e
  Carapicuíba/Barueri; parágrafo de bairros reescrito e rodapé alinhado ao `areaServed`.
- **FAQ 5 → 8:** acerto de cor reescrito (prova em cartela), franquia x particular, o que é franquia e
  martelinho em amassados de estacionamento; `FAQPage` sincronizado pergunta a pergunta.
- **Schema `AutoBodyShop`:** `areaServed` em objetos (inclui Campesina, Rochdale, Quitaúna), 6º serviço
  no `hasOfferCatalog`, `url` e `provider` em cada oferta, `description`, `logo` e `hasMap`.
- **Head:** `title` de 72 → 46 caracteres, `og:site_name`, `og:image:alt`, Twitter Card e cache-buster
  do CSS atualizado.
- **Higiene técnica:** `width`/`height` em todas as `<img>`, `loading` explícito, poster do hero corrigido
  (apontava para arquivo inexistente com `%20`), iframe do Maps sem parâmetros fabricados, `h2 → h4`
  corrigido para `h3`, autoria/data visíveis na home.
- **`llms.txt`:** nova seção com triagem por foto, comparativo técnico, rotas de acesso e dúvidas comerciais.
- Resultado na home: **SEO 100/100** e **GEO 92%** (apenas o aviso de datas em `<time>`, sem erro).

### Fase 7 — Schema da home + 2 artigos técnicos + listagem no blog (04/11/2026)
- **Home:** novo nó JSON-LD `WebPage` com `datePublished` (15/01/2024) e `dateModified` (04/11/2026)
  → home em **SEO 100/100 e GEO 100%**; `aggregateRating` removido do schema (a menção 4.9 no
  Google permanece apenas no HTML visível, como prova social).
- **Novo artigo A:** `franquia-de-seguro-ou-conserto-particular-quando-compensa.html`
  (TechArticle + FAQPage + BreadcrumbList, 3 FAQs espelhadas, 100/100 SEO e 100% GEO).
- **Novo artigo B:** `recuperar-lataria-ou-trocar-peca-criterios-tecnicos.html`
  (TechArticle + FAQPage + BreadcrumbList, 3 FAQs espelhadas, 100/100 SEO e 100% GEO).
- **Listagem:** 2 cards novos no topo de `categoria-reparos-e-manutencao.html`; a página também
  recebeu Open Graph completo, `CollectionPage` + `BreadcrumbList`, autoria/data visíveis e dimensões
  em todas as capas → 45/100 para **100/100 SEO e 100% GEO**.
- **Sincronização:** 2 URLs novas no `sitemap.xml` (prioridade 0.7, lastmod 04/11/2026), `llms.txt`
  (seção de Reparos) e `llms-full.txt` (novas seções 2.5 e 2.6).
- Resultado geral: problemas SEO de 44 → 43 (com 2 páginas novas) e GEO de 30 → 28 páginas com
  pendência; nenhuma regressão.

### Fase 8 — Regularização em lote das 43 páginas legadas (04/11/2026)
- **Open Graph completo** em todas as páginas: `og:image:width/height/type` (tipo detectado pela extensão
  real do arquivo), `og:locale`, `og:site_name` e `twitter:card`; bloco OG reordenado em ordem canônica.
- **Títulos**: 34 títulos acima de 60 caracteres encurtados removendo sufixos de marca; 9 páginas com
  reescrita mínima para não deixar frase truncada.
- **Descrições**: 18 descrições acima de 155 caracteres ajustadas para a faixa 140–155 (corte em fim de
  frase quando possível); 2 descrições curtas completadas.
- **Imagens**: `width`/`height` reais injetados (dimensões medidas nos arquivos) e `loading` definido em
  todas as `<img>` — `eager` no topo e `lazy` fora da dobra.
- **Dados estruturados**: `BreadcrumbList` (ligado à home, montado a partir do breadcrumb visível) em
  todas as páginas; datas (`datePublished`/`dateModified` reais, extraídas do histórico do git) e
  `author` nos nós de artigo; `Service` com `provider` apontando para `#autobodyshop`; `CollectionPage`
  e `WebPage`/`AboutPage`/`ContactPage` nas páginas que não tinham schema.
- **Hierarquia de títulos**: `h4` do rodapé convertido para `h3` em todo o site e `h4` de conteúdo
  corrigido nas 6 páginas de serviço e em `sobre.html`; `contato.html` teve os `h3` de seção promovidos a `h2`.
- **Correção de bug estrutural pré-existente:** `<p>` órfão em `porta-nao-fecha-batida-estrutural.html`
  que deixava o aninhamento da página desbalanceado.
- **Resultado:** SEO **60/100 → 100/100** (44 páginas com problema → 0) e GEO **80% → 93%**
  (30 páginas com problema → 0). Restam apenas avisos de conteúdo (seções de FAQ ausentes e artigos
  com um único H2), fora do escopo estrutural desta fase.
- Scripts temporários do lote removidos de `scratch/` após a execução.


### Fase 9 — Reestruturação semântica da Home e desarme de canibalização (08/11/2026)
- **Diagnóstico:** auditoria completa da Home apontou densidade muito baixa para as palavras-chave centrais
  (`funilaria e pintura em Osasco` 5× = 0,20% e `funilaria em Osasco` 1× = 0,04%), ausência de resposta
  direta extraível, conflito de intenção com um artigo e uma categoria, e Home linkando apenas 1 dos 44 artigos.
- **Home — blocos novos:** parágrafo de resposta direta (`.fg-answer-box`) no topo do bloco de conteúdo
  (`#sobre-resumo`), seção discursiva `#como-escolher-oficina` (~290 palavras, 4 critérios técnicos) e hub
  `#guias-tecnicos` com 8 links para artigos-pilar.
- **Home — H2 estratégicos:** modificador local adicionado a 3 títulos (serviços, cabine de pintura e guia de fotos)
  e H2 de processo reescrito para carregar "Funilaria e Pintura".
- **Home — estrutura:** conteúdo principal agora dentro de `<main id="conteudo">` (antes as sections ficavam
  soltas entre header e footer); `dateModified` e a barra de atualização passaram para 08/11/2026.
- **Densidade final (mensurada por script, 3.009 palavras de conteúdo principal):** `funilaria e pintura em Osasco`
  **12× (0,40%)**, `funilaria em osasco` **5× (0,17%)**, `oficina de funilaria e pintura em osasco` **6× (0,20%)**,
  `funilaria` **32× (1,06%)**, `osasco` **41× (1,36%)**.
- **Schema da Home:** `streetAddress` com bairro (`3121 - Cipava`), `FAQPage` ligado ao `#webpage` via
  `mainEntityOfPage`, e `slogan`, `knowsAbout`, `paymentAccepted` e `currenciesAccepted` adicionados ao
  `AutoBodyShop`. Espelhamento FAQ visível × schema reconferido: **8 × 8, zero divergências**.
  `sameAs` e `hasMap` permanecem intocados até a definição da URL/CID do Google Perfil da Empresa.
- **Canibalização desarmada:** `oficina-de-funilaria-e-pintura-em-osasco-como-escolher` passou a
  `Como Escolher Oficina de Funilaria e Pintura em Osasco` (title, og:title, headline e H1) e
  `categoria-autoridade-local-e-intencao-de-busca` passou a `Super Dicas de Funilaria e Pintura | FG Car Osasco`
  (title, og:title, nome do schema e H1).
- **Links de retorno para a Home:** âncora exata `funilaria e pintura em Osasco` inserida em `sobre.html`,
  `contato.html` e nas 6 landing pages de serviço (antes, a frase mais valiosa do site não existia em nenhum link interno).
- **Arquitetura de links:** Home deixou de linkar 1 artigo e passou a linkar 9 (hub de 8 + o guia de escolha).
- **GEO:** bairros do `llms.txt` e do `llms-full.txt` alinhados com o que a Home realmente cita
  (removidos Cidade das Flores, Jardim das Flores, Umuarama, Presidente Altino, Continental, Butantã, Lapa e Pinheiros).
- **CSS:** componentes novos adicionados no fim de `style.css` (`.fg-answer-box`, `.fg-guide-list`, `.fg-guide-close`,
  `.fg-hub-links`) com tokens de `:root` e breakpoints 768/480; versão da folha na home → `v=20261108a`.
- **Correção pré-existente no CSS:** removidas 4 linhas duplicadas de `.main-header.fg-header-scrolled
  .mobile-toggle .bar` que estavam fora do `@media (max-width: 992px)`, com um `}` órfão (o bloco aplicava
  `!important` em todas as larguras). `style.css` voltou a 631 chaves abertas / 631 fechadas, sem fechamentos órfãos.
- **Resultado:** SEO **100/100 com 1 aviso** (o de `termos-de-uso`, dispensado por decisão editorial) e
  GEO **93% com 46 avisos**, ambos inalterados em relação à fase anterior — a entrega é de profundidade
  competitiva, não de conformidade técnica.

### Fase 10 — Sincronização do NAP oficial do Google Perfil da Empresa (08/11/2026)
- **Origem:** dados confirmados diretamente no GBP pelo cliente.
  - Número correto: **3121** (o site declarava 3151).
  - CEP correto: **06075-380** (o site declarava 06080-125).
  - Bairro oficial: **Cipava**.
- **Diagnóstico da divergência:** o CEP antigo (06080-125) corresponde ao bairro **Vila Osasco** nas bases dos
  Correios, enquanto o CEP novo (06075-380) retorna **Cipava** — confirmando que a divergência de NAP era real
  e não apenas um erro de digitação no número.
- **Substituição cirúrgica e auditada:** 230 valores trocados em **95 arquivos**
  (`3151` → `3121`: 198 ocorrências · `06080-125` → `06075-380`: 32 ocorrências), incluindo:
  - **Home:** `streetAddress`, `postalCode`, `hasMap`, texto do `FAQPage`, resposta direta, CTA da triagem,
    rodapé, links do Google Maps e do Waze e o `iframe` do mapa incorporado.
  - **Páginas:** `contato.html`, `sobre.html`, `politica-de-privacidade.html`, `termos-de-uso.html`,
    6 landing pages de serviço, 5 categorias e os 31 artigos publicados.
  - **Templates:** `template-post-padrao`, `template-post-cuidados-e-prevencao`,
    `template-post-restauracao-de-veiculos` e `template-artigo`.
  - **GEO/IA:** `llms.txt` e `llms-full.txt`.
  - **Governança:** `.clinerules` (tabelas e CTA final), `PROJECT_CONTEXT.md`, `ANALISE_PROJETO.md`,
    `PLANO_CONTEUDO_BLOG_FGCAR.md`, `_MEMORIA_PROJETO.md` e `PROGRESS.md`.
  - **Rascunhos:** os `.md` de `artigos/`, para evitar recontaminação em futuras publicações.
- **Integridade da escrita:** reescrita feita em UTF-8 com preservação do BOM por arquivo; varredura de
  U+FFFD em todos os arquivos alterados retornou **zero caractere de substituição** (nenhum acento corrompido).
- **Verificação final:** **0 ocorrências** de `3151`, `06080-125` ou `06080125` em todo o repositório.
- **Auditores:** SEO **0 problemas / 100** e GEO **0 problemas / 93%**, sem regressão. Os scripts validam
  rua, cidade e telefone (não número nem CEP), por isso não precisaram de ajuste.

### Fase 11 — Amarração do Google Perfil da Empresa ao Schema.org (08/11/2026)
- **URL curta oficial resolvida:** `https://maps.app.goo.gl/AApNdrfzaAZE6DZh7` → redireciona para a ficha
  `/maps/place/Fg+Car+Oficina+e+Funilaria+e+Pintura/@…`, da qual foram extraídos:
  - **CID:** `1676882558526959725` (decimal de `0x17457bcd6f0c306d`).
  - **URL canônica por CID:** `https://www.google.com/maps?cid=1676882558526959725` (validada, HTTP 200).
  - **Coordenadas do pino:** `-23.5516665` / `-46.7916685` (parâmetros `!3d`/`!4d`).
  - **Feature ID:** `g/11vhqf8756`.
- **Schema da home (`AutoBodyShop`):**
  - `hasMap` → URL canônica por CID (substituiu a busca textual genérica).
  - `sameAs` → Instagram + URL por CID + URL curta oficial.
  - `geo` → coordenadas exatas do pino (antes `-23.5512` / `-46.7901`).
  - `aggregateRating` → `ratingValue` 5.0 · `reviewCount` 4 · `bestRating` 5 · `worstRating` 1.
- **`/sobre` (`AboutPage`) e `/contato` (`ContactPage`):** nós `AutoBodyShop` passaram a declarar
  `@id` compartilhado (`…#autobodyshop`), `hasMap`, `sameAs` completo e `geo` — consolidando a entidade
  no mesmo nó da home em vez de três nós paralelos. `/sobre` não tinha `geo`; foi adicionado.
- **Correção de defeito no mapa de `/contato`:** o `iframe` usava um **place ID fictício**
  (`1s0x94ce55a9b1c1c1c1%3A0x1`) com coordenadas fixas. Substituído pelo embed por endereço
  (`…,3121 - Cipava, Osasco - SP, 06075-380`), o mesmo padrão já usado na home.
- **Consistência da nota:** o texto visível ainda dizia "4.9" (title, `og:description`, `twitter:description`,
  selo do hero e bloco de conteúdo). Corrigido para **5.0** — divergir do `aggregateRating` seria pior do que
  não declarar nota. Nenhuma outra página usava a menção.
- **Nota de conformidade:** o Google não exibe estrelas para *self-serving reviews* em `LocalBusiness`
  desde 2019. O `aggregateRating` foi mantido porque o dado é real e verificável no perfil, e porque
  motores de IA o usam para desambiguar a entidade — não como expectativa de rich snippet.
- **Resultado:** SEO e GEO sem regressão; JSON-LD das 3 páginas validado por parse.

### Fase 12 — Amarração de entidade nas 6 landing pages de serviço (08/11/2026)
- **Objetivo:** uniformizar o grafo local — todas as declarações de `AutoBodyShop` do site passam a apontar
  para o mesmo perfil do Google, com o mesmo CID e o mesmo pino.
- **Aplicado nas 6 landing pages** (`funilaria-de-colisao-e-batidas`, `pintura-em-estufa-climatizada`,
  `martelinho-de-ouro-express`, `recuperacao-de-para-choques`, `polimento-tecnico-e-cristalizacao`,
  `retoques-rapidos-spot-repair`), dentro do nó `provider` de cada `Service`:
  - `sameAs` → Instagram + URL por CID + URL curta oficial (antes só Instagram);
  - `hasMap` → `https://www.google.com/maps?cid=1676882558526959725` (novo);
  - `geo` → `-23.5516665` / `-46.7916685` (novo);
  - `@id` → `https://funilariaosasco.com.br/#autobodyshop` (já existia — o nó já era compartilhado com a home).
- **Escrita segura:** substituição aplicada só quando o bloco-alvo ocorria exatamente **1 vez** por arquivo,
  com detecção de EOL (LF) e preservação de BOM; JSON-LD das 6 páginas revalidado por parse: **3 blocos cada,
  0 erros**, com `provider.hasMap`, `provider.geo` e `provider.sameAs` (3 URLs) conferidos.
- **Os 2 artigos não precisaram de alteração:** `franquia-de-seguro-…` e `recuperar-lataria-…` são `TechArticle`
  e declaram a oficina como `about` com **referência pura por `@id`** — sem `sameAs`, sem `geo`, por design.
  É a forma recomendada de vincular entidades distribuídas: o nó é definido uma vez (home) e referenciado
  nas demais páginas. Duplicar ali as propriedades fragmentaria a entidade em vez de consolidá-la.
- **Estado do grafo local:** home (`AutoBodyShop` completo + `aggregateRating`) → `/sobre` e `/contato`
  (nós com o mesmo `@id`, `hasMap`, `sameAs` e `geo`) → 6 landing pages (idem) → 2 artigos (referência por `@id`).

### Fase 13 — Hero da Home: vídeo em loop substituído por imagem estática (11/11/2026)
- **Motivo:** o `<video autoplay loop>` da primeira dobra era o maior custo de LCP da home e não passava
  pelo cache de imagem. Trocado pela foto real da oficina (Porsche Taycan azul em restauração/pintura,
  com a fachada da FG Car ao fundo).
- **Processamento (`scripts/hero_image_optimize.py`, local e não publicado):** `Pillow 12.3` sobre
  `images/Funilaria e Pintura em Osasco.png` (607×332, RGBA), achatada sobre `#060913`, upscale Lanczos +
  `UnsharpMask` leve e saída WebP `method=6`:
  - `images/funilaria-pintura-osasco-restauracao-porsche-fg-car.webp` — **1280×700 · 114,4 KB** (desktop);
  - `images/funilaria-pintura-osasco-restauracao-porsche-fg-car-mobile.webp` — **768×420 · 67,8 KB** (mobile).
- **Metadados EXIF/XMP (SEO/GEO local):** `DocumentName`, `ImageDescription` ("Restauração automotiva e
  pintura profissional de Porsche realizada na oficina FG Car em Osasco SP."), `Artist`/`Copyright`
  ("FG Car Funilaria e Pintura - Osasco"), `UserComment` + `XPComment` com telefone/WhatsApp
  **+55 11 94772-7682**, endereço completo e palavras-chave; `GPSLatitude` **-23.5516665** /
  `GPSLongitude` **-46.7916685** (mesmo pino do `AutoBodyShop`) + altitude e data. Texto do EXIF gravado em
  Latin-1 (padrão ASCII do formato) e pacote XMP em UTF-8 com `photoshop:City`, `Iptc4xmpCore:Location`,
  `dc:subject` e `exif:GPS*`. Verificação por releitura (`scripts/hero_image_report.py`): acentos corretos,
  GPS e XMP presentes.
- **HTML (`index.html`):** `<video>` removido; `<picture>` com `<source media="(max-width: 768px)">` +
  `<img class="hero-bg-image" width="1280" height="700" loading="eager" fetchpriority="high"
  decoding="async">` e `alt` descritivo. Dois `rel="preload" as="image"` com `media` por breakpoint
  garantem que só o arquivo do dispositivo seja baixado.
- **CSS (`style.css`, bloco novo no fim do arquivo):** `.video-background-wrapper picture` herda a caixa do
  wrapper; `.hero-bg-image` com `object-fit: cover`, `object-position: 62% center` e `opacity: 0.72` no
  desktop. Em `≤992px` e `≤640px` a imagem repete a faixa mascarada (`top`/`height` + `mask-image`) que o
  vídeo ocupava, preservando o layout mobile sem deslocamento. Overlays (`.video-overlay`) intactos.
- **Cache-busting:** folha de estilos da home → `style.css?v=20261111a`.
- **Resultado:** SEO **0 problemas / 100 de média** (index 100/100) e GEO **0 problemas / 100% na home**
  após a mudança. Nenhum `!important` novo, nenhum token de `:root` duplicado.
- **Nota:** o antigo `videos/video-fundo.mp4` e a regra `.hero-bg-video` foram mantidos no repositório
  (regra de não reescrever seções existentes do CSS), mas não são mais usados pela home; o `script.js`
  já protegia o autoplay com `if (heroVideo)`, então a remoção do elemento não gerou erro.


---

### Fase 14 — Padronização total de URLs limpas e 301 (11/11/2026)
- **Diagnóstico em produção:** `/<slug>.html` não era indexado em duplicidade, mas o Pages respondia
  **308** pela normalização automática de HTML — e nem a regra genérica `/*.html /:splat 301!` nem a
  versão explícita por página mudavam isso. Teste controlado (`/teste301 /sobre 301`) provou que o
  `_redirects` **é** lido (respondeu 301), mas a normalização de `.html` do Pages roda **antes** dele e
  sempre devolve 308. Conclusão: `_redirects` sozinho não consegue entregar o 301 exigido.
- **Conteúdo já conforme:** varredura nas 47 páginas publicadas encontrou **0 canonicals com `.html`**,
  **0 links internos com `.html`**, **0 ocorrências em `llms.txt`/`llms-full.txt`** e sitemap 100% limpo.
  Nada de conteúdo precisou ser reescrito.
- **`functions/_middleware.js` (solução efetiva):** novo middleware de Pages Functions, sem dependências,
  que roda **antes** do asset e devolve **301** para `*.html` e para barra final, preservando a query
  string (`/contato.html?x=9` → `/contato?x=9`) e o `Location` relativo. `/index.html`, `/index` e `/index/`
  caem em `/`. Requisições `POST/PUT/PATCH/DELETE` e todos os assets passam direto por `context.next()`.
  O rewrite interno continua automático: o Pages serve `/<slug>.html` quando a rota limpa é pedida.
- **`_redirects` mantido como fonte declarativa (`scripts/generate_redirects.py`):** 101 regras estáticas
  geradas do sitemap — home, **47** `/<slug>.html → /<slug> 301!`, **47** `/<slug>/ → /<slug> 301!` e as 4
  regras de host. Serve de documentação e de rede de proteção caso a normalização de HTML do Pages mude;
  ficou **sem splat no meio do caminho** (não suportado) e com comentários em ASCII puro.
- **`.assetsignore`:** `functions/` passa a ser ignorado no upload (o Pages compila a pasta em separado),
  evitando expor o código do middleware como asset.
- **`sitemap.xml` regerado (`scripts/generate_sitemap.py --write`):** mesmas 47 URLs, mesmos `lastmod`,
  `changefreq` e `priority`, seções preservadas. Correções: BOM removido, última URL (que estava comprimida
  em uma única linha) normalizada e `</urlset>` fechado corretamente. **0 URLs com `.html`, 0 duplicatas.**
- **Novos auditores locais (não publicados):**
  - `scripts/link_checker.py` — 47 páginas, **3.573 links internos testados**, canonical × `og:url` ×
    arquivo existente, sitemap × arquivos, e cobertura/compatibilidade do `_redirects` → **0 problemas**;
  - `scripts/redirect_test.py` — simulação da semântica do Pages seguindo a cadeia de redirects:
    **145 casos, 0 falhas**, no máximo 1 salto por URL.
- **`_routes.json`:** não foi criado. Ele só serve para excluir rotas de Functions em projetos grandes; aqui a
  única função é um `_middleware.js` de borda que intercepta tudo — um `_routes.json` mal configurado
  desativaria justamente esse middleware.
- **Índice de busca:** o projeto não tem busca interna/index JSON (nenhum `fetch` de índice no `script.js`),
  então não havia gerador de índice a ajustar; a fonte de URLs continua sendo o `sitemap.xml`.
- **`robots.txt`:** mantém `Disallow: /painel-leads` e `/painel-leads.html` (defesa em profundidade após o 301).
- **Resultado em produção (11/11/2026, após deploy):** `/sobre.html` **301** → `/sobre`; `/sobre/` **301** →
  `/sobre`; `/index.html` **301** → `/`; `/contato.html?x=9` **301** → `/contato?x=9`; artigo com `.html`
  **301** → URL limpa; rotas limpas **200** com `canonical` correto; seguir os redirects termina em **200**
  em **1 salto** (sem loop); `/style.css`, `/script.js`, `/sitemap.xml`, `/robots.txt`, `/llms.txt` e as
  imagens seguem **200**. SEO **0 problemas / 100** e GEO **0 problemas / 93%** (avisos pré-existentes).
- **Ponto aberto resolvido na Fase 15:** `www.funilariaosasco.com.br` respondia 200 com o mesmo conteúdo;
  a consolidação para o apex passou a ser feita pelo próprio middleware.


### Fase 15 — Consolidação www → apex no middleware (11/11/2026)
- **Problema:** `https://www.funilariaosasco.com.br/...` respondia **200** com o mesmo conteúdo do apex
  (duplicidade de host). As regras de host do `_redirects` não são aplicadas nesse projeto — só as de path.
- **Solução em `functions/_middleware.js`:** checagem de host no início do `onRequest`. Quando o host é
  exatamente `www.funilariaosasco.com.br`, responde **301** para `https://funilariaosasco.com.br` +
  caminho **já limpo** + query string. Como a rota sai limpa do próprio middleware, `www/sobre.html` chega
  ao apex em **um único salto** (sem cadeia): `https://funilariaosasco.com.br/sobre`.
- **Isolamento de ambiente (regra estrita):** apenas o host `www.funilariaosasco.com.br` é interceptado.
  `localhost`, `127.0.0.1` e qualquer `*.pages.dev` (preview de branch ou de produção) seguem apenas com a
  regra de `.html`/barra final, em `Location` **relativo** — nunca são empurrados para o apex. Requisições
  que não são `GET/HEAD` continuam passando por `context.next()`.
- **Refatoração:** a normalização de rota virou a função `caminhoLimpo()` (barra final, `.html`, `/index`),
  reaproveitada tanto no redirect de host quanto no de rota.
- **Teste local (`scripts/middleware_test.mjs`, Node 22, sem dependências):** o arquivo é importado como ESM
  via data URL e exercitado com `Request`/`Response` reais — **23 casos, 0 falhas**, cobrindo www (raiz, rota
  limpa, `.html`, barra final, `index.html`, query string, http→https, artigo), apex, `localhost:8788`,
  `127.0.0.1`, `pages.dev` (produção e preview com hash) e `POST`. Cadeia de saltos medida: **1 salto** em
  todos os casos testados.
- **Validação em produção (11/11/2026):**
  - `www/` → **301** `Location: https://funilariaosasco.com.br/`
  - `www/sobre` → **301** `Location: https://funilariaosasco.com.br/sobre`
  - `www/sobre.html` → **301** `Location: https://funilariaosasco.com.br/sobre` (1 salto)
  - `www/contato.html?x=9` → **301** `Location: https://funilariaosasco.com.br/contato?x=9`
  - `www` em http → **301** para o apex em https
  - `apex/sobre.html` → **301** `/sobre` e `apex/sobre` → **200** (regra anterior preservada)
  - `fgcar-funilaria.pages.dev/sobre` → **200** e `.../sobre.html` → **301** `/sobre` (relativo, preview intacto)
  - Seguindo os redirects: **200** em `https://funilariaosasco.com.br/<rota>` com **1 salto**, sem loop.
- **Auditores:** `link_checker.py` e `redirect_test.py` seguem em **0 problemas / 0 falhas**; SEO e GEO sem
  alteração (nenhum HTML foi tocado).


### Fase 16 — Pacote P0: 404 real, higiene de arquivos, imagens WebP e lastmod real (27/11/2026)

> Execução do pacote P0 sem alterar conteúdo editorial: nenhum texto de artigo foi reescrito.
> Mudanças restritas a `<head>` (OG/robots), referências de imagem, datas de atualização,
> configuração de deploy e criação da página de erro.

#### 1. Página 404 própria (fim do soft-404)
- Criado `404.html` com `<meta name="robots" content="noindex, follow">`, sem `canonical`,
  header sticky padrão (logo, navegação e WhatsApp), bloco `.fg-404-*` escopado no próprio arquivo,
  CTA principal para envio de fotos no WhatsApp, atalhos para os 6 serviços, categorias, `/sobre` e
  `/contato`, além do NAP completo (endereço, CEP, telefone e horário).
- Bootstrap do GA4 idêntico ao das demais páginas (Consent Mode v2 + filtro `?interno=sosseo`),
  `analytics.js` e `script.js` incluídos — o 404 passa a ser medido em vez de cair na home.
- `404.html` é **excluída** de `sitemap.xml`, `generate_redirects.py`, `seo_checker.py`,
  `geo_checker.py`, `validar_ontologia.py`, `link_checker.py` e `redirect_test.py`: é resposta de
  erro, não rota pública indexável. As rotas inexistentes agora retornam o arquivo com status 404
  (antes o Pages devolvia a home com 200).
- `_redirects` não ganhou regra para `/404` — o middleware já normaliza `/404.html` → `/404` e a
  página continua fora do índice por `noindex`.

#### 2. Higiene de arquivos de desenvolvimento e mídia pesada
- **Descoberta em produção:** o Cloudflare Pages (deploy estático, sem build) **não aplica o
  `.assetsignore`** — o arquivo vale para Workers Static Assets. Antes da correção, `/PROGRESS.md`,
  `/README.md`, `/ANALISE_PROJETO.md`, `/GOOGLE-APPS-SCRIPT-CRM.js`, `/template-*` (via 301) e os
  masters JPG respondiam **200**. A proteção efetiva passou a ser feita em duas camadas:
  1. **`functions/_middleware.js` — bloco “arquivos internos”**: responde **404** (com
     `X-Robots-Tag: noindex, follow`) para `*.md`, `*.py`, `*.mjs`, `*.docx`, `*.map`, `*.log`,
     `*.tmp`, `.js` fora de `script.js`/`analytics.js`, `.txt` fora de `robots.txt`/`llms.txt`/
     `llms-full.txt`, `template-*`, nomes iniciados por `_`/`.`, pastas `artigos/`, `scripts/`,
     `functions/`, `scratch/`, PNGs diferentes de `logo-fgcar.png` e JPGs diferentes de
     `*-og.jpg`/`og-funilaria-pintura-osasco.jpg`. `/favicon.png`, `style.css`, `sitemap.xml`,
     `.webp`, o logo e as versões OG seguem **200**.
  2. **`.gitignore` + `git rm --cached`**: dez PNGs de origem (28,4 MB) saíram do versionamento
     (permanecem no disco, inclusive `Funilaria e Pintura em Osasco.png`, usado pelo
     `hero_image_optimize.py`), então também deixam de existir no build.
- `.assetsignore` recebeu a seção **10) Mídia fonte / não referenciada** (`images/*.png`,
  `images/*.jpg`, `images/*/*.jpg` com re-inclusão do logo, `*-og.jpg` e do OG master). O arquivo
  fica como documentação e como defesa para uma futura migração para Workers — **não** é o que
  bloqueia hoje.
- Templates continuam bloqueados no middleware, assim como `README.md`, `PROJECT_CONTEXT.md`,
  `PROGRESS.md`, `ANALISE_PROJETO.md`, `PLANO_CONTEUDO_BLOG_FGCAR.md` e os `.md` de `artigos/`.

#### 3. Imagens: WebP ≤ 250 KB + OG 1200×630
- 49 imagens de conteúdo (capas e técnicas) convertidas de JPG para WebP preservando as dimensões
  originais (1376×768), com **qualidade 82 e `method=6`**: **38,12 MB → 8,21 MB (-78%)**.
  Nenhum WebP passou de **199 KB** (alvo ≤ 250 KB). Como as dimensões não mudaram, todos os
  `width`/`height` já declarados continuam corretos (verificado por script: 0 divergências).
- 20 imagens usadas em `og:image`/`twitter:image` ganharam versão dedicada `<nome>-og.jpg` em
  **1200×630** (crop central, JPEG progressivo, ≤ 160 KB); as metas `og:image:width/height/type`
  seguem corretas. O master `og-funilaria-pintura-osasco.jpg` foi mantido.
- `loading="eager"` + `fetchpriority="high"` aplicados à **primeira imagem de conteúdo** (capa/LCP)
  de 41 páginas; `loading="lazy"` removido dessa posição. Imagens técnicas e de cards seguem `lazy`.
  A home já usava `eager` + `fetchpriority="high"` no hero (Fase 13), sem alteração.
- 0 referências quebradas: 83 caminhos `images/*` conferidos, todos existentes no disco.

#### 4. Sitemap com `lastmod` real
- `scripts/generate_sitemap.py` agora calcula `lastmod` por página via `git log -1 --format=%cs`
  e usa a data do dia quando o arquivo tem alteração ainda não commitada.
- `sitemap.xml` regerado com `--write`: **47 URLs**, 0 com `.html`, 0 duplicatas, 404 ausente.
- 44 páginas alteradas tiveram `dateModified` no JSON-LD (75 ocorrências), o aviso visível
  (`Atualizado em <time datetime>`) e a barra de autoria alinhados a **27/11/2026**;
  `datePublished` permaneceu intacto. Páginas não tocadas (`/contato`, `/politica-de-privacidade`,
  `/termos-de-uso`) mantiveram suas datas reais de commit no sitemap.

#### Validação final (27/11/2026)

| Validador | Resultado |
|---|---|
| `seo_checker.py . --strict` | **100/100** — 0 problemas, 0 avisos (47 páginas) |
| `geo_checker.py . --strict` | **100%** — 0 problemas, 0 avisos (47 páginas) |
| `validar_ontologia.py . --strict` | **100/100** — 0 problemas, 0 avisos |
| `link_checker.py .` | 3.583 links internos, **0 problemas** |
| `redirect_test.py` | **0 falhas** |
| `middleware_test.mjs` | **0 falhas** (51 casos, incluindo o bloqueio de arquivos internos) |
| `analytics_test.mjs` | **607/607** verificações, 52 páginas, 0 falhas |
| Referências `images/*` quebradas | **0** |
| Divergência `width`/`height` × dimensão real | **0** |

---

### Fase 17 — Pacote P1: Home como pilar único, FAQPage em massa e categorias enriquecidas (27/11/2026)

> Consolidação da Home como página pilar de "funilaria e pintura em Osasco", com desarme de
> canibalização interna, rich results de FAQ, páginas de categoria com conteúdo próprio e
> `og:image` exclusiva por página. Nenhuma URL nova foi publicada (sitemap segue com 47 URLs).

#### 1. Hierarquia semântica e anti-canibalização
- **Home:** H2 de localização passou a `Oficina de Funilaria em Osasco: Cipava, Km 18, Centro e Bela Vista`
  (os bairros já estavam no `areaServed` do `AutoBodyShop` e no texto da seção). `title` (46 caracteres),
  `meta description` (151), H1 e o `WebPage`/`AutoBodyShop` (descrição, slogan, `knowsAbout`) mantidos.
- **Páginas satélite que disputavam o termo amplo foram reescritas para o tópico específico**
  (`title`, `og:title`, H1, `headline`, `name` do `WebPage` e item do breadcrumb):
  - `oficina-de-funilaria-e-pintura-em-osasco-como-escolher` → **Como Escolher Oficina de Funilaria: 8 Critérios**;
  - `como-encontrar-uma-boa-oficina-de-funilaria` → **Como Encontrar Boa Oficina de Funilaria: Checklist**;
  - `o-que-avaliar-em-um-orcamento-de-funilaria-e-pintura` → **Orçamento de Funilaria: O Que Conferir Antes de Aprovar**;
  - `sobre` → **Sobre a FG Car | Oficina de Funilaria e Pintura** (sem "em Osasco" no title);
  - `categoria-autoridade-local-e-intencao-de-busca` → **Super Dicas FGCar: Guias de Funilaria em Osasco**
    (nome sincronizado no `CollectionPage`, no `ItemList`, no breadcrumb dos 5 artigos e no `articleSection`).
- **Links contextuais para a Home (`/`)** com âncoras descritivas em 5 variações, inseridos no rodapé do
  bloco "Leitura complementar" de **30 artigos** (29 pelo script + `porta-nao-fecha-batida-estrutural`),
  em **6 páginas de serviço** (card "Oficina de Funilaria e Pintura em Osasco") e nas **5 categorias**
  (card equivalente na ponte de serviços). Ancoras genéricas `Conhecer Serviço ➔` e
  `Conhecer Serviço e Etapas ➔` (24 ocorrências na home, serviços e categorias) foram substituídas por textos
  específicos do serviço. Nenhuma `<a>` vazia encontrada (as únicas sem texto são botões com SVG e `aria-label`).

#### 2. Colorimetria Digital consolidada como página comercial
- `title` truncado (`...Garante o Acerto`) corrigido para **Colorimetria Digital em Osasco: Acerto Exato de Cor** (51),
  com `og:title`, `name` do `WebPage`, breadcrumb e `headline` alinhados ao novo H1
  **Colorimetria Digital: Acerto Exato da Cor Original do Seu Veículo**.
- Card próprio adicionado nos **6 blocos "Outros Serviços Automotivos em Osasco"**, nas **5 pontes de
  serviços das categorias** e no grid `#servicos` da home (7º card), com âncora descritiva
  "Ver como funciona a colorimetria".

#### 3. Rich results (`FAQPage`) e `<main>`
- **`FAQPage` adicionado em 34 páginas** (28 artigos + 6 landing pages + colorimetria) que tinham FAQ visível
  em `<details>/<summary>` sem schema; a Home já possuía o nó. Total: **43 páginas com `FAQPage`**
  (`mainEntityOfPage` → `#webpage` local, `@id` → `#faq`).
- Perguntas e respostas foram extraídas do próprio HTML visível; verificação automática de
  correspondência exata: **43 páginas OK, 0 divergências**. As 8 setas decorativas do FAQ da home
  receberam `aria-hidden="true"` para que o texto lido coincida com o schema.
- **`<main id="conteudo">`** adicionado às 8 páginas que não tinham a tag (6 landing pages de serviço,
  `/sobre` e `/contato`); a colorimetria já possuía.

#### 4. Categorias do blog com conteúdo próprio (600+ palavras únicas)
- Cada uma das 5 categorias recebeu seção `.fg-cat-content` com **introdução do tema, critérios técnicos
  de escolha, resumo de apoio ao nicho e FAQ de 3 perguntas com `FAQPage`**:
  | Categoria | Palavras no `<main>` | Boilerplate |
  |---|---|---|
  | Reparos e Manutenção | 1.039 | 32% |
  | Pintura Automotiva e Estética | 1.006 | 32% |
  | Restauração de Veículos | 788 | 38% |
  | Cuidados e Prevenção | 767 | 39% |
  | Super Dicas FGCar | 814 | 38% |
- Bloco CSS novo no fim de `style.css` (`.fg-cat-content`, `.fg-cat-block`, `.fg-cat-text`,
  `.fg-cat-list`, `.fg-cat-faq-item`) com tokens de `:root` e breakpoints 768/480.

#### 5. `og:image` exclusiva
- **17 imagens novas 1200×630 JPEG** (`<slug>-og.jpg`, 67–162 KB) geradas a partir de foto própria de cada
  página para os **6 serviços** e **11 artigos** que usavam a OG institucional genérica, a capa de outro
  artigo ou um `.webp` declarado como 1200×630.
- `og:image`, `og:image:width/height/type` e `twitter:image` atualizados nas 17 páginas. A colorimetria já
  tinha OG dedicada. Serviços e artigos agora têm **0 OG compartilhada** (restam apenas páginas
  institucionais e categorias usando a OG da marca).

#### Validação final (27/11/2026)

| Validador | Resultado |
|---|---|
| `seo_checker.py . --strict` | **100/100** — 0 problemas, 0 avisos (47 páginas) |
| `geo_checker.py . --strict` | **100%** — 0 problemas, 0 avisos (47 páginas) |
| `validar_ontologia.py . --strict` | **100/100** — 0 problemas, 0 avisos |
| `link_checker.py .` | 3.677 links internos, **0 problemas** |
| `redirect_test.py` | **0 falhas** |
| `middleware_test.mjs` | **0 falhas** |
| `analytics_test.mjs` | **607/607** verificações, 52 páginas, 0 falhas |
| `sitemap.xml` | 47 URLs, 0 com `.html`, 0 duplicatas (`generate_sitemap.py --write`) |
| Balanceamento de tags (`div/section/main/details/article`) | **0 páginas desbalanceadas** |

---

### Fase 18 — Correção de data/hora e duplicidade de leads no painel (01/12/2026)

> **Diagnóstico:** os registros #19 a #24 do `/painel-leads` são **pares do mesmo cliente**
> (Douglas, Giovanni, José Fernando): uma linha vem do Google Sheets com data/hora e a outra é a
> cópia do Cloudflare KV, que **não gravava `data`/`hora`** — só `timestamp`. O painel caía no
> fallback `data || 'Hoje'` + `hora || 'Recente'`, exibindo **"Hoje às Recente"** nas linhas ímpares/pares
> alternadas. As duas cópias nunca eram deduplicadas porque a assinatura usada era
> `telefone_data_hora` e a cópia do KV chegava sem data/hora.

#### Backend (worker `sosseo-crm`, endpoint `/api/fgcar-leads`)
- **Gravação padronizada:** todo lead novo passa a gravar `data` (`dd/mm/aaaa`), `hora` (`HH:MM`),
  `timestamp` (epoch ms), `createdAt` e `updatedAt` no fuso `America/Sao_Paulo`, além de `tipo`,
  `origem`, `status` (`novo`) e `arquivado` (`false`). Antes o registro salvo não tinha data/hora nem canal.
- **Backfill sem reescrever o KV:** `normalizarLeadFgcar()` deriva `data`/`hora`/`createdAt` na **leitura**
  para todos os registros antigos (Douglas 24/11 19:55, Giovanni 01/12 16:46, José 01/12 17:11).
- **Idempotência:** reenvio do mesmo formulário (mesmo `id`) atualiza o registro existente em vez de
  criar cópia, preservando a data/hora original.
- **Edição de status/arquivamento (`PUT`/`PATCH` e `action`: `status_update`, `update_lead`, `arquivar`,
  `desarquivar`):** só campos da whitelist são alterados; `id`, `data`, `hora`, `timestamp` e `createdAt`
  são intocáveis e devolvidos em `camposProtegidosIgnorados`.
- **Fim da criação acidental de leads:** qualquer `action` desconhecida passa a responder **400**; antes caía
  no bloco de gravação e criava um registro novo (a causa das cópias sem data/hora). `PATCH` deixou de
  cair no fallback de assets.

#### Frontend (`painel-leads.html`)
- Normalizador único (`formatarDataHoraLead`, `horaDoValorLead`, `dataHoraDoLead`, `normalizarLead`) que
  entende **pt-BR, ISO, epoch e as células de hora ancoradas em `1899-12-30`** da planilha — sem
  `"Hoje"`/`"Recente"` em nenhum caminho.
- `consolidarLeads()` junta as duas fontes do mesmo cliente no mesmo dia e remove duplicatas por `id`
  e por assinatura, completando o canal/origem que só a planilha tinha.
- `parseDateToTimestamp` passou a entender ISO (antes devolvia `Date.now()` e quebrava ordenação e filtro mensal).
- Nova coluna **Status** na tabela e, no modal de detalhes, seleção de status, observação e botão
  **Arquivar/Restaurar** — enviados por `PATCH` para o KV, preservando explicitamente `data`, `hora`,
  `timestamp` e `createdAt`.
- `renderLeadsTable([])` deixou de cair em `getLeads()` (limpava a tela e recarregava tudo).
- Hora desconhecida não é mais exibida como `00:00`: fica vazia (`—`) e, ao consolidar, o registro
  herda a hora real da outra fonte (caso da linha `lead_17`, que mostrava `00:00` em 31/10).

#### Validação
| Verificação | Resultado |
|---|---|
| `worker_fgcar_test.mjs` (worker real + KV em memória) | **27/27** — data/hora no GET, POST completo, PATCH/arquivamento sem alterar datas, ação desconhecida em 400 |
| `painel_fgcar_test.js` (payloads reais #19–#24) | **14/14** — zero "Hoje/Recente", 3 pares consolidados, Tamara mantém os 2 contatos |
| `painel_integracao_test.js` (painel + worker) | **10/10** — 5 clientes, 5 linhas, sem duplicata |
| `seo_checker.py . --strict` | 100/100, 0 problemas, 0 avisos |
| `geo_checker.py . --strict` | 100%, 0 problemas, 0 avisos |
| `validar_ontologia.py . --strict` | 100/100, 0 problemas, 0 avisos |
| `analytics_test.mjs` | 607/607, 52 páginas, 0 falhas |

> Pendente de publicação: `git push` deste HTML e `wrangler deploy` do worker `sosseo-crm`
> (o backend roda fora deste repositório).

#### Publicação e achado de segurança (01/12/2026)
- Publicado: painel em produção (`/painel-leads` 200, `/painel-leads.html` 301) e worker
  `sosseo-crm` (versão `4c0399af-7124-43b4-8265-35b29a2ba118`).
- **Achado durante a verificação:** o worker servia `assets.directory = "."` **sem filtro**, expondo
  `/.git/HEAD`, `/.git/config`, `/worker.js`, `/wrangler.json` e `/README.md` com HTTP 200.
- **Correção:** `run_worker_first: true` no `wrangler.json` + guarda de arquivos internos no topo do
  `fetch` do worker (+ `.assetsignore` documentando a lista) + `.gitignore` para o cache `.wrangler/`.
  Verificado em produção: painel (`/`, `/app.js`, `/style.css`, `/favicon.png`) e `/api/fgcar-leads`
  seguem **200**; `.git/*`, `worker.js`, `wrangler.json`, `README.md`, `.gitignore` e `functions/*`
  passaram a responder **404**.

---

### Fase 19 — Desalinhamento de colunas no painel (registros #19–#21) (29/12/2026)

> **Diagnóstico (com dados reais do webhook):** o Apps Script reimplantado em ~22/12 passou a gravar
> as linhas no layout de **9 colunas** `[ID, Data, Hora, Nome, Telefone, Pagina, Origem, Tipo, Timestamp]`
> dentro de uma planilha cujo cabeçalho ainda é o **legado** (6 colunas nomeadas:
> `Data, Hora, Nome, Telefone, Pagina, Tipo`). O `doGet` mapeia por cabeçalho, então os campos
> chegaram deslocados em 1 coluna: `nome` recebia a **Hora** (ISO ancorada em `1899-12-30`),
> `telefone` recebia o **Nome** e `pagina` recebia o **Telefone**. Os registros afetados são
> **Anderson Moraes** (`lead_1797958201921`, 22/12/2026 13:50) e **Aline Marques**
> (`lead_1797936833277`, 22/12/2026 07:53) — dados íntegros na planilha (colunas A–I) e no KV.
> O painel ainda transformava essas linhas em registros sintéticos com a **data do dia** em que era
> aberto (`dataHoraDoLead` caía em `hoje` quando só a hora era reconhecida), gerando as linhas
> fantasma #19 (22/12), #20 (25/12) e #21 (29/12). O layout responsivo e o token `PAINEL_TOKEN`
> não têm relação com o deslocamento (o token apenas fazia o painel exibir só a planilha).

#### Apps Script (`GOOGLE-APPS-SCRIPT-CRM.js`)
- **Leitura tolerante:** `contextoPlanilha_`, `linhaPareceDeslocada_`, `lerLeadDaLinha_` leem por
  cabeçalho (com aliases `página/whatsapp/celular`), recuperam linhas deslocadas (posição canônica)
  e convertem células `Date` em texto — `Data` `dd/MM/yyyy`, `Hora` `HH:mm` (sem `1899-12-30`).
- **Migração idempotente:** `normalizarPlanilha_()` reescreve a planilha no cabeçalho canônico de
  9 colunas, preserva colunas extras nomeadas, não apaga linhas e converte as células para texto
  (`setNumberFormat('@')`). Exposta como `normalizarPlanilha()` (execução única) e no menu
  **CRM FG Car → Normalizar planilha (layout 9 colunas)** (`onOpen`).
- **Escrita à prova de desalinhamento:** `doPost` chama `garantirLayoutCanonico_()` antes de ler/gravar
  e grava via `gravarLeadNaPlanilha_()` (mapeia cada campo pelo cabeçalho vigente). `doGet` devolve
  os campos já normalizados (`id, data, hora, nome, telefone, pagina, origem, tipo, timestamp`).

#### Painel (`painel-leads.html`)
- `realinharLinhaDeslocada()` reconstrói a linha deslocada (usa o timestamp da chave `""` para
  data/hora exatas; recupera nome, telefone e página) antes da normalização.
- `dataHoraDoLead` **não** usa mais a data de hoje como fallback: sem data resolvida, `data` fica vazia.
- Descarte de linhas irrecuperáveis (sem telefone utilizável e sem nome textual) e limpeza automática
  dos registros sintéticos antigos do `localStorage` (ids `fg_<epoch>_`).

#### Validação
| Verificação | Resultado |
|---|---|
| `scratch/_apps_script_layout_test.mjs` (mock de planilha com os dados reais capturados) | **18/18** — doGet antes/depois da migração, idempotência, doPost em planilha legada, ação inválida recusada |
| `scratch/_painel_realinhar_test.js` (payload real do webhook + KV + sintéticos antigos) | **13/13** — Anderson/Aline corretos, zero `1899-12-30`, sem linhas fantasma, sem duplicatas |
| `scratch/_remote_test.js` / `scratch/_render_test.js` | sem regressão (filtro de exclusão e escape de HTML preservados) |
| `seo_checker.py . --strict` | 100/100 — 0 problemas, 0 avisos |
| `geo_checker.py . --strict` | 100% — 0 problemas, 0 avisos |
| `validar_ontologia.py . --strict` | 100/100 — 0 problemas, 0 avisos |

> Ação operacional: reimplantar o `GOOGLE-APPS-SCRIPT-CRM.js` (Nova versão) e rodar
> `normalizarPlanilha()` **uma única vez** (com backup/versão da planilha) para alinhar os registros
> existentes ao layout canônico. Nenhum dado é apagado.

#### Execução em produção e encerramento (29/12/2026)
- **Apps Script reimplantado** (Nova versão) e `normalizarPlanilha()` executada uma única vez:
  `{"status":"ok","layout":"legado","linhas":23,"deslocadas":2}` — 23 linhas migradas para o
  cabeçalho canônico de 9 colunas, 2 linhas deslocadas recuperadas, **nenhuma linha apagada**.
- **Planilha alinhada:** o `doGet` devolve `data` (`dd/MM/yyyy`) e `hora` (`HH:mm`) como texto
  (fim do `1899-12-30`). Anderson (`lead_1797958201921`) e Aline (`lead_1797936833277`) agora vêm
  como `22/12/2026` · `13:50` / `07:53`, com nome, telefone, página, origem e canal nas colunas certas.
- **Painel regularizado:** registros alinhados e sem as linhas fantasma (#19–#21). `Página de Origem`
  = `pagina` e `Canal de Ação` = `tipo` refletem fielmente o payload do site — a Anderson mostra
  `🎯 chatgpt.com (perfil-empresa)`, valor originado do `utm_source`/`utm_campaign` capturados na
  sessão do visitante (não de mapeamento de coluna nem do painel). `script.js` **não** foi alterado.
- **Frente encerrada.** Acompanhamento: conferir os próximos leads no `/painel-leads` para confirmar
  que seguem no layout canônico (nome, telefone, data, hora, página e canal alinhados).

---

## 3. Pendências

### CRM / leads
- [x] Corrigir o desalinhamento de colunas do painel/planilha (Fase 19). — concluído em 29/12/2026; migração executada (`layout: legado`, `linhas: 23`, `deslocadas: 2`).
- [ ] Acompanhar os próximos leads no painel para confirmar que seguem no layout canônico de 9 colunas.
- [ ] (Opcional, não aplicado) Rever `script.js`: guardar URL/referrer de entrada e limpar `fg_utm_medium`/`fg_utm_campaign` quando chegar um `utm_source` novo.

### Conteúdo
- [ ] Publicar os artigos prioritários do cluster pós-acidente (`PLANO_CONTEUDO_BLOG_FGCAR.md`, seção 4).
- [ ] Cobrir o cluster de preços/valores (intenção comercial alta).
- [ ] Revisar e atualizar os 26+ artigos antigos com o padrão de metadados atual (8 itens, Takeaway por último).
- [x] Incluir FAQ + schema `FAQPage` nos artigos que ainda não têm. — concluído em 27/11/2026 (Fase 17): 34 páginas receberam `FAQPage` espelhando o FAQ visível; 43 páginas no total, correspondência exata verificada.

### SEO / GEO
- [x] Revisar `lastmod` do `sitemap.xml` após cada publicação. — automatizado em 27/11/2026 (Fase 16): gerado a partir do histórico do Git.
- [ ] Auditar links internos (clusters por categoria) e corrigir órfãos.
- [x] Monitorar Core Web Vitals (peso das capas e do vídeo de fundo da home). — vídeo em loop removido em 11/11/2026 (Fase 13); capas convertidas para WebP ≤ 199 KB e capa em `eager`/`fetchpriority="high"` em 27/11/2026 (Fase 16).
- [ ] Validar rich results (BlogPosting/FAQ) no Search Console.
- [ ] **`og:locale` ausente** em 44 das 45 páginas publicadas (só a home declara o locale).
- [x] Home sem `og:site_name` (resolvido em 04/11/2026, junto com `og:image:alt` e Twitter Card); 29 artigos sem `og:image:width/height/type`.
- [ ] 25 páginas sem `datePublished`/`dateModified` no JSON-LD (só têm data visível).
- [ ] 16 páginas sem autoria identificada no schema; 7 sem JSON-LD (legais, categorias e contato).
- [ ] Revisar títulos com mais de 60 caracteres e descrições fora de 140–155.

### SEO local — bloqueios de entidade (aberto em 08/11/2026)
- [x] **Google Perfil da Empresa amarrado ao schema (08/11/2026):** `hasMap` e `sameAs` passaram a usar a URL
      canônica por CID (`https://www.google.com/maps?cid=1676882558526959725`) e a URL curta oficial
      (`https://maps.app.goo.gl/AApNdrfzaAZE6DZh7`) na home, em `/sobre` e em `/contato`. Ver Fase 11.
- [x] **NAP sincronizado com o GBP (08/11/2026):** número **3121** e CEP **06075-380** (bairro **Cipava**) aplicados
      em 95 arquivos. O valor anterior (3151 / 06080-125) apontava para o bairro Vila Osasco nos Correios e estava
      errado em todo o site. Ver Fase 10.
- [x] **Coordenadas exatas do pino (08/11/2026):** `geo` atualizado para `-23.5516665` / `-46.7916685`, extraídas
      do parâmetro `!3d`/`!4d` da URL resolvida do perfil. Ver Fase 11.
- [x] **`aggregateRating` (08/11/2026):** implementado com os dados reais do perfil — 5.0 · 4 avaliações · melhor 5.
      As menções visíveis ("4.9") foram corrigidas para 5.0 no title, nas descriptions e no selo do hero.
      **Nota:** o Google não exibe estrelas de *self-serving reviews* para `LocalBusiness`; o dado permanece
      válido para desambiguação de entidade por motores de IA.
- [x] **Nome da entidade:** confirmado pelo cliente que o GBP usa "FG Car Oficina **e** Funilaria e Pintura",
      igual ao site — item encerrado sem alteração de grafia.
- [x] **Amarração replicada nas 6 landing pages de serviço (08/11/2026):** `hasMap` por CID, `sameAs` com as
      três URLs e `geo` exato dentro do nó `provider`/`AutoBodyShop`. Ver Fase 12.
- [x] **Os 2 artigos já estavam corretos:** `franquia-…` e `recuperar-lataria-…` usam
      `about: { "@type": "AutoBodyShop", "@id": "…#autobodyshop" }` — **referência pura ao nó**, sem `sameAs`
      próprio. (A anotação anterior desta lista dizia que tinham `sameAs` só do Instagram: estava equivocada.)
      Manter a referência por `@id` é o padrão recomendado; duplicar propriedades ali fragmentaria a entidade
      em vez de consolidá-la.

### Performance
- [ ] LCP do hero: vídeo de fundo de 2,1 MB com `autoplay`; avaliar `preload="none"` e carregamento pós-`load`
      (exige alteração no `script.js`, que é arquivo protegido).
- [x] Limpar `images/`: PNGs não referenciados (7,8 MB, 7,5 MB e 6,8 MB) e arquivos com espaço no nome.
      Resolvido em 27/11/2026 (Fase 16): PNGs retirados do Git e do deploy; masters JPG e PNGs não são mais
      servidos; capas em WebP (≤ 199 KB).

### Infra / operação
- [ ] Manter `_headers` limitado ao domínio provisório (revisar ao migrar de Pages para Workers).
- [ ] Documentar rotina de backup da planilha de leads (Google Sheets).
- [ ] Confirmar mensalmente o NAP do site x Google Perfil da Empresa.

### Técnico / dívida
- [ ] Substituir estilos inline remanescentes dos artigos por classes em `style.css` (sem alterar visual).
- [ ] Unificar `template-artigo.html` (legado) com `template-post-padrao.html` após validação do novo padrão.
- [ ] Criar rotina de verificação automática de HTML/JSON-LD (`scratch/`).

---

## 4. Decisões registradas

| Data | Decisão | Motivo |
|---|---|---|
| 26/10/2026 | Não versionar `Imagens-GMN-Geotag/`, `artigos/*.html` e `*.docx` | Peso e risco de conteúdo duplicado; acervo permanece no disco |
| 26/10/2026 | `og:image` único 1200×630 em JPG | Compatibilidade com WhatsApp/Facebook/LinkedIn |
| 26/10/2026 | Manter backend de leads no Worker central SOSSEO | Já funciona e preserva o CRM atual |
| 02/11/2026 | Artigos na raiz são a fonte publicada; `artigos/` guarda só `.md` | Evita duplicidade de URLs |
| 02/11/2026 | Novo template com banner 2 colunas + sidebar | Melhor escaneabilidade, mais CTAs, padrão visual único |

---

## 5. Como atualizar este documento

1. Ao concluir uma tarefa, adicione uma linha na seção **Histórico** dentro da fase/data correspondente.
2. Marque o item concluído em **Pendências** (`[x]`) e registre novas pendências descobertas.
3. Se houver mudança de arquitetura, infraestrutura ou identidade visual, atualize também `PROJECT_CONTEXT.md` e `ANALISE_PROJETO.md`.

---

## 6. Backlog Editorial: Refinamento de Escaneabilidade (16 Artigos)

> Registrado em **04/11/2026**. A auditoria de GEO aponta 16 artigos publicados com **apenas 1 `<h2>`**
> de seção. São textos longos sustentados por um único subtítulo, o que prejudica a escaneabilidade
> (parágrafos extensos sem quebra visual) e a extração de trechos por motores de IA.
>
> **Decisão:** a divisão em subtítulos adicionais será feita **gradualmente**, artigo por artigo, junto com
> as próximas revisões de conteúdo — não é uma alteração estrutural em lote. Cada intervenção deve
> preservar a redação original, apenas promovendo trechos já existentes a `<h2>`/`<h3>` e respeitando a
> hierarquia `h1 > h2 > h3` sem pular níveis.
>
> Enquanto a revisão não acontece, o aviso permanece como **informativo** (não é defeito de marcação):
> todos os 16 artigos estão com `0` problemas nos auditores e com nota SEO 100/100.

- [ ] `arrumar-funilaria-antes-de-vender-ou-negociar-assim-mesmo.html`
- [ ] `colorimetria-digital-acerto-exato-da-cor-original.html`
- [ ] `como-encontrar-uma-boa-oficina-de-funilaria.html`
- [ ] `como-proteger-o-carro-do-sol-e-da-chuva.html`
- [ ] `como-saber-se-a-oficina-de-pintura-e-confiavel.html`
- [ ] `cuidados-basicos-para-evitar-ferrugem-na-lataria.html`
- [ ] `de-quanto-em-quanto-tempo-polir-o-carro.html`
- [ ] `manchas-na-pintura-causas-e-como-remover.html`
- [ ] `materiais-premium-secagem-em-estufa-repintura-excelencia.html`
- [ ] `muito-alem-da-estetica-tintas-alta-performance-protegem-lataria.html`
- [ ] `o-barato-que-custa-caro-riscos-pintura-automotiva-baixo-custo.html`
- [ ] `o-que-avaliar-em-um-orcamento-de-funilaria-e-pintura.html`
- [ ] `oficina-de-funilaria-e-pintura-em-osasco-como-escolher.html`
- [ ] `por-que-um-bom-servico-de-pintura-valoriza-seu-carro-na-revenda.html`
- [ ] `porta-nao-fecha-batida-estrutural.html`
- [ ] `tecnicas-modernas-de-pintura-automotiva-acabamento-de-fabrica.html`

### Nota técnica — CTAs em `termos-de-uso.html`

O auditor de SEO mantém **um** aviso no site: `apenas 2 CTA(s) de WhatsApp (recomendado 3+)` em
`termos-de-uso.html`. Esse aviso está **dispensado por decisão editorial**: a página é
**institucional/jurídica**, cujo objetivo é informar condições de uso — não converter. Forçar um terceiro
CTA comercial em um documento legal piora a experiência e o próprio enquadramento jurídico do texto.

- Regra: o requisito de **3+ pontos de conversão** do `.clinerules` (§4) vale para home, serviços,
  categorias e artigos — **não** para páginas legais (`termos-de-uso.html`, `politica-de-privacidade.html`).
- Estado atual: os 2 CTAs existentes (cabeçalho e subbar mobile) permanecem intactos.
- Consequência aceita: a média de SEO do domínio fica em **100/100 com 1 aviso informativo**, e não
  100/100 sem avisos.

---

## 7. Fechamento de ontologia do grafo (14/11/2026)

> Executado via gatilho **Execute Ontologia** (regra global), com autorização explícita do cliente
> para a **Opção A** (aplicar tudo). Escopo: as **47 páginas publicadas da raiz** + `llms.txt` e
> `llms-full.txt`. `artigos/*.html`, `painel-leads.html`, `template-*.html` e `script.js` não foram tocados.

### Problemas corrigidos

- **Referências `@id` órfãs:** `#autobodyshop` era citado por `publisher`/`about` em 9 páginas
  (5 categorias, `politica-de-privacidade`, `termos-de-uso`, `franquia-de-seguro...`,
  `recuperar-lataria...`) sem estar declarado na própria página. Agora **todas as 47 páginas declaram
  localmente** o nó completo, com o mesmo NAP.
- **Ausência de `#website`:** criado o nó `WebSite` (`https://funilariaosasco.com.br/#website`) em todas
  as páginas, com `publisher` → `#autobodyshop`. `isPartOf` deixou de ser um `WebSite` inline anônimo.
- **Artigos sem nó de página:** os 31 artigos passaram a declarar `WebPage` (`<slug>#webpage`) e
  `BlogPosting`/`TechArticle` (`<slug>#article`), com `mainEntityOfPage` resolvendo dentro da página.
- **Publicador duplicado:** o `publisher` inline “FG Car Oficina” (sem `@id`, sem NAP) foi substituído por
  `{"@id": ".../#autobodyshop"}`. `author` também aponta para a entidade única.
- **NAP divergente:** unificados `name` (“FG Car Oficina e Funilaria e Pintura”), `streetAddress`
  (“Av. Visconde de Nova Granada, 3121 - Cipava”), `telephone` (`+55-11-94772-7682`), `openingHoursSpecification`,
  `sameAs`, `hasMap` e `areaServed` em todas as páginas.
- **Coordenadas oficiais:** adotado `-23.5516665 / -46.7916685` como `geo` canônico (valor já usado no
  JSON-LD da home e das páginas de serviço) e alinhados `llms.txt` e `llms-full.txt`, que traziam
  `-23.5512 / -46.7901`.
- **Breadcrumbs:** removido o nível “Blog” que apontava para a própria categoria e criada a hierarquia real
  `Início → Categoria → Artigo`. Nomes dos níveis passaram a espelhar o título da categoria; a categoria
  sem `@id` e com URL duplicada (`categoria-reparos-e-manutencao`) foi normalizada.
- **Catálogo simétrico:** `hasOfferCatalog` com os 6 serviços passou a existir em todas as páginas (antes só
  na home) e cada categoria declara `ItemList` com seus artigos (`numberOfItems` conferido), substituindo o
  `hasPart` isolado.
- **Vocabulário:** removido o `aggregateRating` auto-declarado da home (5,0 / 4 avaliações) e o texto
  “Avaliação 5.0 no Google” segue apenas como copy visível, sem marcação de nota.
- **`articleSection`:** padronizado com o nome real da categoria (corrigido o texto
  “Super Dicas de Funilaria e Pintura FGCar em Osasco”).

### Validação

- Criado `scripts/validar_ontologia.py` (local, não versionado — igual aos demais auditores) com as
  checagens O1–O7: JSON válido, referência `@id` resolvida, NAP simétrico (HTML/JSON-LD/`llms*`), nós
  completos, breadcrumb real, vocabulário schema.org e catálogo simétrico.
- Resultado: **47 páginas, 0 problemas, 0 avisos — Ontologia 100/100** (`--strict`, exit 0).
- `seo_checker.py --strict`: **100/100**, 0 problemas, 1 aviso já documentado (`termos-de-uso`, §6).
- `geo_checker.py --strict`: 0 problemas, 48 avisos já documentados (16 artigos com 1 `<h2>` e sem FAQ, §6).

### Pendências (não bloqueantes)

- [ ] Os avisos de escaneabilidade dos 16 artigos seguem no backlog editorial da §6.
- [ ] Reprocessar `sitemap.xml` / `_redirects` apenas se novas páginas forem publicadas
  (`py scripts/generate_sitemap.py --write` e `py scripts/generate_redirects.py`).


---

## 8. Google Analytics 4 com Consent Mode v2 (17/11/2026)

> Ativação do GA4 (`G-716HE8LM4J`) no padrão da agência: bootstrap inline síncrono no `<head>`,
> Consent Mode v2, filtro de tráfego interno e banner de consentimento LGPD. O conteúdo e o SEO das
> páginas existentes não foram alterados — apenas o `<head>` e a Política de Privacidade.

### O que foi implementado

- **Bootstrap inline do GA4** logo após o `<meta name="viewport">`, nas **47 páginas públicas da raiz**
  e nos **4 `template-*.html`** (`painel-leads.html` ficou de fora): `window.dataLayer`,
  `function gtag()`, `gtag('consent','default', ...)`, `gtag('js')`, **um único**
  `gtag('config', 'G-716HE8LM4J', { anonymize_ip: true, send_page_view: true })` e **um único** loader
  assíncrono do `gtag.js`. Nenhum disparo manual de `page_view`.
- **Consent Mode v2:** `analytics_storage` inicia `granted` (medição anônima por legítimo interesse, com IP
  anonimizado); `ad_storage`, `ad_user_data` e `ad_personalization` permanecem `denied` até o aceite, com
  `wait_for_update: 500`. Quem já recusou (`fgcar_cookie_consent = 'denied'`) inicia com o analítico negado;
  quem já aceitou recebe `gtag('consent','update', ...)` liberando os 4 sinais **antes** do `config`.
- **Filtro de tráfego interno:** `?interno=sosseo` grava `fgcar_internal_traffic = '1'`, envia
  `traffic_type: 'internal'` no `config` e remove o parâmetro da URL com `history.replaceState`;
  `?interno=0` limpa a marcação.
- **Banner de cookies (`analytics.js` + bloco CSS `.fg-cookie-banner` em `style.css`):** texto coerente com o
  comportamento real. “Aceitar todos” emite **um** `consent update` com os 4 sinais liberados;
  “Recusar / Só o essencial” nega os 4 sinais (inclusive o analítico). Nenhum dos botões reemite `config`
  nem dispara `page_view`.
- **Política de Privacidade:** seção 6 reescrita (medição anônima ativa por padrão, publicidade só após o aceite
  e recusa desativando também a medição), base legal do Art. 7º, IX incluída na seção 3, botão
  “Revisar preferências de cookies” (`data-cookie-preferences`) e `dateModified` para 17/11/2026.
- `.assetsignore` recebeu `!analytics.js` para garantir o arquivo no deploy.

### Validação

- `node scripts/analytics_test.mjs`: **596/596 verificações**, 51 páginas, **0 falhas**
  (estrutura do head + simulação do consentimento, do banner e do filtro interno).
- `seo_checker.py . --strict`: **100/100** — 0 problemas, 1 aviso já documentado (`termos-de-uso`, §6).
- `geo_checker.py . --strict`: **93%** — 0 problemas, 48 avisos já documentados (backlog editorial, §6).
- `validar_ontologia.py . --strict`: **100/100** — 0 problemas, 0 avisos.
- `validar_grafo.py` não existe nesta pasta `scripts/` (checagem coberta pelo validador de ontologia).

### Pendências

- [ ] Criar a dimensão personalizada `traffic_type` (escopo sessão) no painel do GA4 para ler o filtro interno nos relatórios.
- [ ] Cadastrar o tráfego interno nas definições de coleta do GA4 (Administrador → Fluxos de dados → Definir tráfego interno).

---

## 9. Auditoria pré-deploy da Skill de Rotina de Sites (19/11/2026)

> Execução do protocolo `meu-cerebro/04_PADROES/SKILL_AUDITORIA_ROTINA_SITES.md`
> (Pilares 1, 2 e 3) com correções aplicadas até **100/100 e 0 avisos** nos quatro
> validadores `--strict`.

### Achados e correções aplicadas

- **Pilar 1 — GA4/Consent:** 1 loader `G-716HE8LM4J` por página, Consent Mode v2 na ordem
  correta, filtro `?interno=sosseo` e `analytics.js` sem `config`/`page_view` extra
  (`analytics_test.mjs`: 596/596). Nenhum resíduo de GTM/`UA-` e **nenhum placeholder
  `G-SERVICO`** no código publicado (as únicas ocorrências do padrão são comentários
  `GUIAS-TECNICOS-BLOG-SERVICO`).
- **Pilar 2 — Imagens e dados estruturados:**
  - FAQ de 29 artigos migrada de `<h3>/<h4>` para `<details>/<summary>` (3 a 4 perguntas por post).
  - 16 artigos com apenas 1 `<h2>` tiveram os títulos de seção promovidos de `<h3>` para `<h2>`.
  - 7 imagens duplicadas byte a byte removidas (3 da fachada e 4 pares do diretório `Conserto/`);
    13 referências atualizadas para o arquivo canônico.
  - 2 imagens de conteúdo renomeadas para kebab-case:
    `Cabine-de-Pintura-Fg-Car-Funilaria-em-Osasco.webp` → `cabine-de-pintura-fg-car-osasco.webp`
    e `Funilaria-e-Pintura-em-Osasco.webp` → `funilaria-e-pintura-em-osasco.webp`.
  - A imagem não rastreada `images/Funilaria e Pintura em Osasco.png` (fonte do gerador
    `scripts/hero_image_optimize.py`) foi **preservada**.
  - 0 imagens quebradas, 0 `<img>` sem `alt`, sem `width/height` ou com `title` redundante.
- **Pilar 3 — NAP, indexação e painel:** NAP idêntico em HTML, JSON-LD e `llms*`; canonical,
  breadcrumb e `sitemap.xml` sem `.html`; `painel-leads.html` com `noindex` fora do sitemap e
  dos `llms*`. `contato` e `sobre` receberam `datePublished`/`dateModified`; `termos-de-uso`
  ganhou o terceiro CTA de WhatsApp.
- **Resíduos Yoast/WordPress:** rótulos `(YOAST SEO / ASTRA / WORDPRESS)` e
  `(Yoast SEO / Astra / WordPress)` removidos de 40 arquivos (HTML da raiz, templates,
  `artigos/*.html`, `artigos/*.md` e `PLANO_CONTEUDO_BLOG_FGCAR.md`). O bloco de metadados de
  8 itens foi mantido, apenas com rótulo neutro.
- **Conteúdo incompleto:** `porta-nao-fecha-batida-estrutural.html` continha o placeholder
  `{{BODY4}}` e terminava no meio da tabela. Foi finalizado com seções técnicas (causas, riscos,
  etapas do reparo, custo), imagem técnica 16:9 com legenda, FAQ com 4 perguntas
  (`FAQPage` no JSON-LD), bloco de leitura complementar e CTA final com endereço e horário.
  O texto corrompido (`Porta nÃ£o fecha`) foi corrigido.

### Validação final

| Validador | Resultado |
|---|---|
| `seo_checker.py . --strict` | **100/100** — 0 problemas, 0 avisos |
| `geo_checker.py . --strict` | **100%** — 0 problemas, 0 avisos |
| `validar_ontologia.py . --strict` | **100/100** — 0 problemas, 0 avisos |
| `scripts/analytics_test.mjs` | **596/596** — 0 falhas |
| `scripts/link_checker.py .` | 3.582 links, **0 problemas**, 0 avisos |
| `scripts/redirect_test.py` | **0 falhas** |
| `scripts/middleware_test.mjs` | **0 falhas** |
| Duplicatas SHA-256 em `images/` | **0 grupos** |

### Bloqueio crítico aberto (arquivos protegidos — não alterados)

- `painel-leads.html` valida a senha **no navegador** (`DEFAULT_PASS = 'fgcar2026'`, exibida em
  texto claro no modal de configurações) e grava a senha em `localStorage`.
- `GET https://sosseo-crm.sosseosites.workers.dev/api/fgcar-leads` devolve os leads sem
  autenticação; o painel apenas lê a resposta.
- `_headers` aplica `X-Robots-Tag: noindex` aos domínios `pages.dev`, mas não define
  `Cache-Control: no-store` especificamente para o painel.

Correção depende de decisão explícita (token no Worker + envio autenticado no painel e hash da
senha), conforme precedente do site `cambioautomaticoosasco`.

### Pendências

- [ ] Proteger a API de leads e remover a senha em texto claro do `painel-leads.html` (requer autorização).

---

## 2026-12-21 — Fechamento da porta de envios externos indevidos (leads forjados)

**Origem do problema:** o lead "Pentest i631 / teste-pentest" foi inserido direto no endpoint
público `POST https://sosseo-crm.sosseosites.workers.dev/api/fgcar-leads` (sem Origin, sem
honeypot, telefone `0` aceito). O mesmo endpoint aceitava `clear`/`delete` de qualquer origem,
e o `/api/leads` (site sosseo.com.br) aceitava qualquer payload com telefone `0`.

**Worker central `sosseo-crm` (repo `SOSSEO_sites/sosseo-crm`, commit `096a8b6`, publicado com
`wrangler deploy` — versão `7be50c8e-8e90-4b39-bd94-9aa506233bb4`):**
- `origemPermitida()` — `Origin`/`Referer` oficial por endpoint (`funilariaosasco.com.br`,
  `funilariaosasco.pages.dev` para FG Car; `sosseo.com.br`, `sosseosites.workers.dev`,
  `sosseo.pages.dev` para SOSSEO). Requisição sem Origin (curl/ferramenta) segue permitida,
  mas cai nas validações abaixo. Bloqueia também `clear`/`delete`/`PUT` de origem externa.
- `honeypotPreenchido()` — campos `website`, `site`, `url_site`, `honeypot`, `_hp`, `hp`,
  `empresa_site`: preenchido = responde 200 `ignored` sem gravar.
- Validação de campos: nome/contato >= 2 caracteres, telefone obrigatório com DDD + 8/9
  dígitos (`telefoneValido`, aceita `+55`/máscara) — rejeita vazio e `0`; `/api/leads` aceita
  e-mail válido quando não há telefone; todos os textos passam por `textoCurto` (limite de
  tamanho por campo; `relato` 500, `notes` 1000). `id` validado por regex ou gerado no servidor.
- `payloadExcedido()` — rejeita corpo > 16 KB (413).
- `consumirLimite()` — rate limit por IP no KV: 5 criações por 10 minutos por endpoint (429).
- Validação local (13/13 casos em `scratch/_worker_test.mjs`) e verificação em produção
  (12/12 em `scratch/_live_check.mjs`, sem criar lead algum).

**Site `funilariaosasco` (commit `script.js` + `GOOGLE-APPS-SCRIPT-CRM.js`):**
- `script.js`: honeypot `#fgLeadWebsite` (campo oculto, fora do fluxo por teclado) no modal
  `fgLeadModal`; validação no cliente (nome 2–80, telefone 10–11 dígitos com alerta e foco);
  `fgTrackLead` descarta envio com honeypot e limita os campos. O fluxo do WhatsApp (`wa.me`)
  continua igual (modal → submit → abre conversa).
- `GOOGLE-APPS-SCRIPT-CRM.js`: whitelist de ações (`clear`, `delete`, `delete_month`,
  `prune_year`), honeypot, nome/telefone válidos, limite de campos, rate limit por telefone via
  `CacheService` (5/10 min) e `id` validado. **Depende de redeploy manual** no Apps Script
  (o script implantado responde `{"status":"ok"}` e ignora `action`, ver pendência abaixo).
- [ ] Pendente: republicar o Apps Script da planilha (Extensões > Apps Script > substituir pelo
  `GOOGLE-APPS-SCRIPT-CRM.js` > Implantar > Nova versão) para que exclusões e validações valham
  também na planilha.
- [ ] Pendente (auditoria dos outros sites): ver relatório de padronização — `portalmoldeinjecao`,
  `psicanalisealmaeluz`, `mecanicacampinas`, `mecanicaosasco` sem auth nas ações de admin;
  `cambioautomaticocampinas`, `cambioautomaticoosasco`, `portalmoldeinjecao`,
  `psicanalisealmaeluz`, `mecanicacampinas`, `mecanicaosasco` sem honeypot/validação de
  telefone/rate limit no POST público.

### 2026-12-21 — Blindagem dos 4 sites sem auth nas ações destrutivas

Modelo copiado de `cambioautomaticocampinas`: `POST /api/auth` valida a senha no Worker
(secrets `ADMIN_PASSWORD` com lista separada por vírgulas, `OFICINA_PASSWORD`, `AUTH_SECRET`,
`PAINEL_TOKEN`), emite token HMAC de 12h; `GET` e ações de gestão exigem `Authorization: Bearer`;
ações destrutivas restritas ao perfil `admin`.

| Site | Worker | Repo commit | Secrets | Testes produção |
|---|---|---|---|---|
| `portalmoldeinjecao` | `portal-molde-injecao` | `65398b9` | 4 secrets via `wrangler secret bulk` | 12/12 |
| `psicanalisealmaeluz` | `psicanalise-alma-e-luz` | `eec6e4d` | 4 secrets | 13/13 |
| `mecanicacampinas` | `mecanica-campinas` | `fe2d38a` | 4 secrets | 12/12 |
| `mecanicaosasco` | `mecanica-osasco` | `32d1be8` | 4 secrets | 12/12 |

Por site foram aplicados: validação de `Origin`/`Referer` oficiais (403), honeypot `website`
(200 `ignored` sem gravar), nome ≥ 2 e telefone DDD + 8/9 dígitos (400 para vazio/`0`), payload
> 16 KB (413, medindo o corpo real), rate limit 5/10 min por IP no KV (429), CORS restrito à
origem oficial e `textoCurto` em todos os campos. No frontend: campo oculto `website` no modal
(de cada site) e validação de telefone no cliente; painéis de leads passaram a autenticar via
`/api/auth` e enviar Bearer nas chamadas; a troca de senha local foi substituída por aviso de
que a senha vive nos Secrets do Cloudflare.

Painel geral do SOSSEO (`sosseo/js/sites-sosseo.js`, commit `780476f`): as 4 entradas passaram
de `auth: 'public'` para `auth: 'bearer'` + `tokenEnv: 'PAINEL_TOKEN'`. O token de leitura de
cada site deve ser colado no painel geral (botão 🔑, fica no `localStorage` do navegador).
Harness de testes: `scratch/_suite_auth.mjs` + `_test_*.mjs` + `_live_*.mjs` (pasta ignorada).

**Ajuste CORS (2026-12-21):** o GET com `PAINEL_TOKEN` já respondia 200, mas o worker não enviava
`Access-Control-Allow-Origin` para `https://sosseo.com.br`, então o navegador bloqueava a leitura
no painel geral (o 🔑 parecia não funcionar). Adicionado `ORIGENS_LEITURA_CORS = ['sosseo.com.br']`
em `origemCorsPermitida()` nos 4 workers — reflete o CORS de leitura para o painel geral, mas
`origemExterna()` continua bloqueando POST desse domínio (403). Deploys: portal `645ff79f…`
(commit `b743a01`), psicanalise `a4626874…` (`f928512`), mecanica campinas `786110f1…` (`22e5c66`),
mecanica osasco `cf3b93a6…` (`e60f9b8`). Verificação do fluxo do 🔑 (preflight + GET + POST
bloqueado) 16/16 em `scratch/_test_keys_4.mjs`.

**CORS — origens do painel geral (2026-12-21, rodada 2):** `sosseo.com.br` e `www.sosseo.com.br`
já eram refletidos (preflight 204 + GET 200 com `ACAO`); o gap era o **preview** `sosseo.pages.dev`
e `*.sosseo.pages.dev`, que voltavam sem `ACAO` (causa do "Bloqueio de rede/CORS" quando o painel
geral é aberto pelo preview). `ORIGENS_LEITURA_CORS` passou a `['sosseo.com.br', 'sosseo.pages.dev']`
nos 4 workers (o sufixo cobre `www.` e qualquer subdomínio de preview). `OPTIONS` e `GET` refletem
qualquer uma dessas origens; `POST` de todas elas segue **403**. Deploys: portal `e82ecba2…`,
psicanalise `4d05874a…`, mecanica campinas `f65c13df…`, mecanica osasco `26343bce…`; diagnóstico
16 combinações (4 origens × 4 workers) em `scratch/_diag_cors_origens.mjs` — 100% com `ACAO` em
preflight/GET e `POST 403`.
- [ ] Avaliar `ImageObject`/`primaryImageOfPage` nos artigos (Pilar 2.4 da Skill).
- [ ] Revisar as 26 imagens-fonte órfãs de `images/` (originais PNG/JPG dos WebP usados) — mantidas como masters.



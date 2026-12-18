# LIMPAUTO — Landing page (HTML/CSS/JS estático, sem dependências)

**Por que estático:** a página só direciona ao WhatsApp; sem backend, sem build, sem libs = mais rápida, mais segura e fácil de hospedar/reaproveitar.

## Estrutura
index.html · styles.css (variáveis no :root) · main.js (menu) · site.config.js (dados do cliente) · robots.txt · sitemap.xml · assets/logo (logo.png, favicon.svg) · assets/images

## Rodar / build / publicar
- Local: `python3 -m http.server 8080` e abra http://localhost:8080 (ou abra o index.html).
- Build: não é necessário. Publique a pasta inteira (Netlify, Vercel, Cloudflare Pages, GitHub Pages ou hospedagem comum).
- Após definir o domínio: troque `SEU-DOMINIO` em sitemap.xml/robots.txt, adicione canonical e og:url/og:image no `<head>`, envie o sitemap ao Google Search Console e cadastre o Google Meu Negócio (SEO local).

## Pendências (cliente)
1. Logo: já aplicada (assets/logo/logo.png).
2. **Fotos reais** de sofá, colchão, cadeira, banco automotivo e do procedimento: não foram fornecidas e não pude baixar imagens aqui. Hoje há painéis com ícone. Para trocar, coloque `<img src="assets/images/x.webp" alt="..." width="800" height="500" loading="lazy">` dentro de cada `.visual` (no hero, sem lazy e com `fetchpriority="high"`). Use apenas fotos do cliente ou com licença; converta para WebP.
3. Domínio, e-mail e endereço comercial (se desejar), horário de atendimento.
4. Confirmar o link do Instagram no rodapé (deixado comentado no HTML; o link informado tinha parâmetro de rastreio, removido).
5. Imagem Open Graph (1200x630).

## Checklists
**SEO:** title, description, H1 único + H2/H3, HTML5 semântico, âncoras amigáveis, Open Graph, JSON-LD LocalBusiness (sem endereço/nota/horário inventados), robots, sitemap, alt nas imagens (ao inserir), canonical (pendente de domínio).
**Segurança:** sem backend, formulário ou chaves; só scripts próprios; links externos com `rel="noopener noreferrer"`; únicos recursos externos: Google Fonts e Google Maps embed.
**Responsividade:** mobile first, menu hambúrguer (Esc fecha), grids fluidos, `overflow-x:hidden`, botão do WhatsApp 58px. Teste em 360, 768, 1024 e 1440px.
**Acessibilidade:** foco visível, aria no menu e no botão flutuante, `prefers-reduced-motion`, contraste AA nas cores da marca.

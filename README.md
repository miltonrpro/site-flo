# Cícero Florentino — Azulejista e Revestimentos

Landing page de Cícero Florentino, azulejista e profissional de
revestimentos em Santos (SP) e Baixada Santista, especializado em
porcelanato de alto padrão com acabamento fino.

## Estrutura

- `index.html` — página única (hero, dor/solução, serviços, método
  técnico, depoimentos, processo, orçamento/WhatsApp, FAQ, CTA final
  e rodapé).
- `assets/css/style.css` — CSS de produção gerado com o Tailwind CSS
  CLI v3.4.17 (minificado), mais as regras próprias (FAQ e foco visível).
- `assets/js/main.js` — menu de serviços, menu mobile, modal de
  serviço e acordeão do FAQ (carregado com `defer`).
- `assets/img/` — fotos em JPG (fallback) e WebP (formato servido),
  com variantes `*-800w.webp` para as imagens de paisagem.
- `tailwind.config.js` — configuração usada para gerar o CSS.
- `robots.txt` — permite todo o site. Não há `sitemap.xml` porque o
  site ainda não tem domínio.

## Pré-visualizar localmente

```bash
cd site-flo
python3 -m http.server 8000
# abrir http://localhost:8000/
```

## Regenerar o CSS

```bash
npx -y tailwindcss@3.4.17 -c tailwind.config.js \
  -i assets/css/input.css -o assets/css/style.css --minify
```

(`assets/css/input.css` tem as diretivas `@tailwind` e as regras próprias;
o `style.css` gerado já está versionado.)

## Contato (dados da página)

- WhatsApp/telefone: (13) 99166-4710
- Endereço: Rua Carlos Afonseca, 05 — Gonzaga, Santos - SP
- Atendimento: Santos, São Vicente, Praia Grande, Guarujá e toda a
  Baixada Santista — obras previamente agendadas.

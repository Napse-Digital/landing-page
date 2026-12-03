# Napse Digital Solutions — Homepage

Homepage institucional da Napse Digital Solutions, com migração incremental para React + Vite e Motion for React. A implementação segue o blueprint de redesign v1 e os documentos normativos de Napse Foundations.

## Direção implementada

A página é estruturada em torno da oferta de engenharia e implantação:
- hero e posicionamento;
- contexto de necessidades operacionais;
- capacidades de engenharia;
- arquitetura conceitual;
- processo de engenharia;
- divisão de responsabilidades;
- FAQ e CTA.

A página não apresenta categorias como produtos prontos nem inventa clientes, resultados, integrações ou métricas.

## Identidade e assets

- Fundo Deep Forest contínuo com três composições vetoriais responsivas.
- Hero com a imagem original de ondas como atmosfera, integrada ao campo global.
- Hero com topologia operacional 2D em SVG; sem personagem 3D.
- Logo oficial original PNG RGBA, copiado de Napse Foundations sem crop, redesenho ou filtro.
- Manrope nos títulos e Inter em texto/UI.
- Somente os tokens oficiais Design Kit v1.

## Arquitetura, motion e ilustração

O diagrama de arquitetura é 2D, vetorial e semântico. Não há 3D ornamental nem dependência de WebGL para explicar processos. A arte 3D anterior permanece apenas como ativo arquivado, fora da homepage.

React + Motion for React coordenam reveals, stagger e progresso de leitura. O conteúdo continua visível sem JavaScript e com prefers-reduced-motion.

## Executar e validar

```bash
npm install
npm run dev
npm run build
python tools/validate-site.py
node --check script.js
```

O Vite inicia o preview local em http://localhost:4173. O build de produção é gerado em dist/.

## SEO e publicação

A página está em estado de revisão e usa noindex/nofollow até a confirmação do domínio oficial e da publicação de produção. Não inventar canonical ou metadados absolutos. O CTA confirmado é https://wa.me/5518991657817.

## Fonte de verdade

- [Napse Foundations](https://github.com/Napse-Digital/napse-foundations)
- [Homepage redesign blueprint v1](https://github.com/Napse-Digital/napse-foundations/blob/main/references/homepage-redesign-blueprint-v1.md)
- [Creative Engineering Spec](https://github.com/Napse-Digital/napse-foundations/blob/main/design/creative-engineering-spec.md)
- [Claims Register](https://github.com/Napse-Digital/napse-foundations/blob/main/content/claims-register.md)
- [Interaction Spec](https://github.com/Napse-Digital/napse-foundations/blob/main/ux/interaction-spec.md)


## Pacote de avaliação

O build também gera `dist/downloads/napse-design-engineering-v2.zip`, com o código-fonte, os assets e o build de produção. O arquivo é destinado à avaliação e não altera a produção.

Para executar localmente após extrair:

```bash
npm install
npm run dev
```

Não abra `index.html` diretamente via `file://`: Vite/ES modules precisam de servidor local. Para servir somente o build, use `npm run build` e `npm run preview`.

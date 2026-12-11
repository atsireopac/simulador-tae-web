# Site Institucional — Simulador TAE

Site institucional estático do aplicativo Android **Simulador TAE** (`br.com.simuladorsalario.federal`), voltado à simulação salarial dos servidores técnico-administrativos em educação vinculados ao **PCCTAE**.

- **Endereço previsto:** `https://tae.menosquente.com/`
- **Política de privacidade:** `https://tae.menosquente.com/privacidade`
- **E-mail oficial de suporte:** `contato@menosquente.com`
- **Repositório deste site:** https://github.com/atsireopac/simulador-tae-web
- **Repositório do aplicativo Android:** https://github.com/atsireopac/simulador-salario-federal
- **Projeto original:** https://taes.com.br/ (Alan Mól · https://github.com/molx/taes)
- **Licença:** `AGPL-3.0-or-later` (texto integral em [LICENSE](./LICENSE))

## Tecnologias

- HTML5 semântico
- CSS3 puro (sem frameworks externos)
- JavaScript vanilla mínimo (menu mobile acessível, prévia interativa de telas e destaque de índice)
- Ativos 100% locais (sem CDNs, fontes externas, anúncios ou rastreadores)
- Preparado para hospedagem estática na Vercel (`vercel.json` com `cleanUrls` e cabeçalhos de segurança)

## Estrutura de Arquivos

```text
.
├── index.html                  # Página inicial institucional
├── privacidade/
│   └── index.html              # Política de Privacidade (rota /privacidade)
├── 404.html                    # Página de erro 404
├── assets/
│   ├── css/styles.css          # Folha de estilos principal
│   ├── js/main.js              # Interações progressivas em JS vanilla
│   └── img/                    # Ícone oficial (512px) e variantes locais
├── site.webmanifest            # Metadados web locais
├── robots.txt                  # Diretivas de indexação
├── sitemap.xml                 # Mapa de URLs
├── vercel.json                 # Configuração de rotas limpas e cabeçalhos para Vercel
├── LICENSE                     # Licença GNU AGPL v3 (AGPL-3.0-or-later)
├── .gitignore
└── README.md
```

## Execução Local

Basta servir a raiz do projeto com qualquer servidor HTTP estático. Exemplo com Python 3:

```bash
python3 -m http.server 8080
```

Acesse:
- Página inicial: `http://127.0.0.1:8080/`
- Política de privacidade: `http://127.0.0.1:8080/privacidade`

## Autoria, Licenciamento e Independência

- **Desenvolvedor (aplicativo Android e site institucional):** Erik Barbosa da Costa
- **Autor do projeto original e motor salarial:** Alan Mól (`taes.com.br` · `github.com/molx/taes`)
- **Licença deste site:** `AGPL-3.0-or-later` ([LICENSE](./LICENSE)), plenamente compatível com o aplicativo Android (`AGPL-3.0-or-later`), com os ícones vetoriais derivados de Material Design Icons (Apache-2.0) e com o ícone aprovado (`playstore-icon-512.png`, de autoria de Erik Barbosa da Costa). Este site não incorpora código-fonte do motor salarial original (`main.js`, `compressed.js` ou `carreiras.json`).

O Simulador TAE é um projeto independente e não governamental, sem vínculo com o Governo Federal, a Universidade de Brasília (UnB) ou o site original.

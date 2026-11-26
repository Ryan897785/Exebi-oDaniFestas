# Dani Festas Locações

Site da Dani Festas Locações, feito em Angular.

Site publicado: https://ryan897785.github.io/Exebi-oDaniFestas/

## Estrutura

- `danilocacoes/`: código-fonte do site (Angular).
- `docs/`: site compilado, que o GitHub Pages publica. Não edite esses arquivos à mão; eles são gerados pelo build.

## Rodar no computador

```bash
cd danilocacoes
npm install
npm start
```

Depois, abra http://localhost:4200.

## Publicar uma alteração no GitHub Pages

```bash
cd danilocacoes
npm run build:pages
cd ..
git add .
git commit -m "Atualiza o site"
git push
```

O `npm run build:pages` compila o site direto na pasta `docs/`, com o endereço certo do GitHub Pages. Ele também cria o `404.html`, para os links diretos funcionarem (ex.: `/sobre`).

## Configuração do GitHub Pages (uma vez só)

Settings → Pages → Source: **Deploy from a branch** → Branch: **main** / pasta **/docs** → Save.

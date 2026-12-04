# Portfólio — Rafael Diniz · Motion Designer

Site estático (HTML + CSS + JavaScript puro). Não precisa instalar nada nem "buildar": é só subir no GitHub e conectar na Vercel.

## Estrutura

```
index.html          → página inicial
project.html        → página de case (abre qualquer projeto: project.html?p=heineken)
css/style.css       → visual do site (cores, fontes, animações)
js/data.js          → ★ TODO O CONTEÚDO: projetos, cases, contatos, clientes
js/i18n.js          → textos fixos da interface em PT e EN
js/main.js          → idioma, player de vídeo e efeitos (cursor, parallax, tilt…)
js/home.js          → monta a home
js/project.js       → monta a página de case
assets/img/         → favicon e sua foto (rafael.jpg)
assets/projects/    → imagens e previews de cada projeto (uma pasta por projeto)
scripts/            → script para gerar previews leves a partir dos seus renders
vercel.json         → configuração da Vercel
```

## Publicar na Vercel

1. Suba esta pasta para o repositório `potf-lio-motion-rafa` no GitHub.
2. Na Vercel: **Add New → Project → Import** o repositório.
3. Framework Preset: **Other**. Build Command: vazio. Output Directory: vazio (raiz).
4. Deploy. Cada `git push` novo atualiza o site sozinho.

Para ver no seu computador antes de subir: abra a pasta no terminal e rode `npx serve .` (ou `python3 -m http.server`) e acesse o endereço que aparecer.

## O que você precisa preencher (checklist)

- [ ] **Contato**: em `js/data.js` → `SITE.contact`, coloque seu e-mail e/ou WhatsApp (hoje só Instagram e Behance aparecem).
- [ ] **Sua foto**: salve como `assets/img/rafael.jpg` (vertical, 4:5, ~1000px de largura). Sem a foto aparece "RD".
- [ ] **Showreel**: em `SITE.showreel`, coloque o id do vídeo (a seção aparece sozinha).
- [ ] **Revisar os cases**: os textos de desafio, etapas e "O que eu fiz" foram escritos a partir do que existe no seu Drive (nomes de arquivos, versões, formatos). Confira se cada item corresponde exatamente ao que **você** fez em cada projeto e ajuste.
- [ ] **Clientes** (`SITE.clients`): confirme que pode citar cada marca publicamente (especialmente quando o trabalho veio por agência).
- [ ] **Versão final de cada vídeo**: usei a versão de número mais alto de cada pasta (ex.: Heineken v13 4k). Se a aprovada for outra, troque o `id`.
- [ ] **Ferramentas** na seção Sobre (`index.html`, procure "tools").

## Vídeos: de onde vêm

Cada projeto tem um `video` com `type` e `id`:

| type      | id é…                                                     | Observação |
|-----------|-----------------------------------------------------------|-----------|
| `drive`   | o ID do arquivo no Google Drive (o trecho entre `/d/` e `/view`) | Funciona porque a pasta está compartilhada por link. **Se você mudar o compartilhamento, o vídeo para de tocar no site.** |
| `youtube` | o ID do vídeo (`watch?v=ESTE_ID`)                         | Recomendado: pode ser "Não listado". |
| `vimeo`   | o número do vídeo                                         | Ótimo para portfólio (sem anúncios). |
| `file`    | caminho de um .mp4 dentro do site                         | Só para arquivos pequenos (GitHub limita 100 MB por arquivo). |

**Recomendação:** os renders no Drive têm de 100 MB a 1,6 GB e o player do Drive pode demorar a carregar. Para a melhor experiência (e para passar mais profissionalismo), suba as versões finais no **Vimeo** ou no **YouTube como "não listado"** e troque o `type`/`id`. A capa do card continua automática.

## Como adicionar um projeto

Copie um bloco em `window.PROJECTS` (em `js/data.js`) e altere. O mínimo é:

```js
{
  slug: "nome-do-projeto",          // vira o endereço: project.html?p=nome-do-projeto
  category: "motion",               // motion | branding | series | shorts | anim
  year: 2026,
  client: "Nome do Cliente",
  langs: ["pt"],                    // ["pt"], ["en"] ou ["pt","en"]
  title: t("Título em PT", "Title in EN"),
  summary: t("Resumo curto.", "Short summary."),
  video: { type: "drive", id: "ID_DO_ARQUIVO", aspect: "16/9" }   // "9/16" para vertical
}
```

Para virar um **case completo** (aparece em "Destaques"), adicione `featured: true` e um bloco `case` — veja o da Heineken como modelo:

- `challenge` → o desafio do projeto
- `stats` → números (versões, formatos, prazos, resultados reais)
- `steps` → etapas do trabalho
- `role` → **o que você fez** (é o que mais aumenta o valor percebido)
- `extraVideos` → bastidores: transições, antes/depois, versões, formatos
- `process` → imagens do processo (prints do After, styleframes, referências)

A ordem dos projetos no arquivo é a ordem no site.

## Imagens do processo (After Effects, styleframes, referências)

1. Crie a pasta `assets/projects/<slug>/` (ex.: `assets/projects/heineken/`).
2. Exporte as imagens em **.webp ou .jpg**, com até ~1800px de largura e no máximo ~400 KB cada.
   - Prints da timeline/composições do After mostram o nível técnico.
   - Styleframes lado a lado com o frame final mostram o processo.
   - Evite mostrar material confidencial do cliente que não foi publicado.
3. Liste no `case.process` do projeto:

```js
process: [
  { src: "assets/projects/heineken/after-timeline.webp", caption: t("Timeline no After Effects", "After Effects timeline") },
  { src: "assets/projects/heineken/styleframe-01.webp",  caption: t("Styleframe da abertura", "Opening styleframe") }
]
```

A galeria aparece sozinha, com zoom ao clicar (e deslizar no celular).

## Capa e preview no hover (opcional, mas deixa o site muito mais vivo)

- `cover: "assets/projects/adminer/cover.webp"` → capa própria (senão usa a miniatura do Drive/YouTube).
- `preview: "assets/projects/heineken/preview.mp4"` → loop curto, sem som, que toca quando o mouse passa no card (no celular, toca quando o card aparece na tela).

Para gerar `cover.webp` e `preview.mp4` a partir do render final, use o script (precisa do ffmpeg instalado):

```bash
bash scripts/make-previews.sh "/caminho/Motion Heineken v13 4k.mp4" heineken 12
# argumentos: arquivo do render, slug do projeto, segundo inicial do trecho
```

Ele gera um preview de 6s em 960px (~1–2 MB) e uma capa .webp em `assets/projects/<slug>/`.

## Bastidores (case.process): imagens e vídeos curtos

Cada item de `case.process` pode ser uma imagem (`.webp`/`.jpg`) ou um loop curto (`.mp4`). Os loops tocam sozinhos, sem som, quando aparecem na tela. Para cada `.mp4`, deixe ao lado um `.webp` com o mesmo nome (a capa). O script `scripts/make-previews.sh` gera os dois.

**Regra de ouro:** nunca coloque material de referência de terceiros (vídeos/prints que inspiraram o projeto), manuais da marca, fotos de banco do cliente ou prints de conversas.

## Seção "Estudos"

Fica em `window.STUDIES` em `js/data.js`. Cada item aponta para um `.mp4` em `assets/studies/` (com a capa `.webp` de mesmo nome), um título e a técnica estudada (`tag`). Clicar abre o vídeo em pop-up.

## Seção "Vídeo com IA"

Está em `window.AI_PROJECTS` no fim de `js/data.js`. Enquanto estiver vazia, aparece "Em breve". Para adicionar, use o mesmo formato dos projetos.

## Idiomas

- O site abre em português ou inglês conforme o idioma do navegador do visitante, e o botão PT/EN troca na hora.
- Para mandar um link já em inglês para um cliente gringo: `seusite.com/?lang=en`.
- Textos fixos ficam em `js/i18n.js`; textos dos projetos ficam em `js/data.js` (sempre `t("português", "english")`).

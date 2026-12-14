---
title: "Mangoamp, Float Suite e o primeiro PR de fora"
date: "2026-12-14"
leitura: 6
tags: [go, web, terminal, ferramentas]
summary: "O rádio do terminal ganhou temas, 44 estações e um site. O Float Suite ganhou perfis de workspace e o MangoLoops. E chegou o primeiro pull request de outra pessoa."
---

Dezembro foi um mês de arrumar as pontas. Terminei funcionalidades que estavam
pela metade, publiquei o site do Mangoamp e traduzi o blog inteiro. Mas a parte
que mais me marcou não fui eu que escrevi: foi o primeiro pull request de outra
pessoa em um projeto meu.

## O PR que não era meu

O [narayanls](https://github.com/narayanls) abriu o
[PR #1](https://github.com/floatingskies/mangoamp/pull/1) no Mangoamp. Não era
um ajuste de vírgula. Era um sistema de temas completo.

O que ela entregou:

- **Sete temas prontos:** `mango`, `wallpaper`, `terminal`, `catppuccin`,
  `gruvbox`, `nord` e `tokyo-night`. Cada um com metade clara e metade escura.
- **Temas próprios em JSON**, em `~/.config/mangoamp/themes/`. Um tema estende
  outro e troca só as cores que nomeia.
- **O tema `wallpaper`**, que tira a paleta do papel de parede com k-means em
  CIE Lab e se repinta quando a imagem muda.
- **Detecção do papel de parede** no Omarchy, swww, hyprpaper, pywal, wallust,
  GNOME, Cinnamon, Budgie, KDE, XFCE, feh, nitrogen, macOS e Windows.
- **Validação:** cor errada e papel desconhecido são recusados com mensagem
  clara. Arquivo quebrado é ignorado, e os outros temas continuam carregando.

E ainda: nenhuma dependência nova, `go.mod` intacto, README atualizado e o
`--doctor` mostrando o tema ativo. Eu li, rodei e juntei no mesmo dia.

## O que aprendi revisando o PR de outra pessoa

**Um PR bom se explica sozinho.** O texto do PR dizia o que mudou, por quê e
qual era o limite. A revisão virou teste, não arqueologia.

**Documentação é parte do código.** Como o formato do tema estava escrito no
README, eu não precisei perguntar nada sobre o JSON.

**O desenho aguentou.** O Mangoamp já separava o estado da tela do áudio. O
tema entrou como mais uma camada, sem mexer no tocador. Se uma funcionalidade
grande entra sem quebrar o resto, o desenho estava certo.

**Erro visível é melhor que erro silencioso.** Tema com cor inválida é ignorado
e reportado. O programa não fica bonito pela metade e mudo.

O nome dela está na lista de contribuidores, e o tema padrão continua o mesmo.
Foi a melhor parte do mês: ver que outra pessoa conseguiu usar o programa e
mudá-lo sem falar comigo.

## Mangoamp: 44 estações e um site

O rádio cresceu. Entraram **30 estações do SomaFM**, então a lista passou de 14
para **44 canais**. Tem rock, folk, metal, jazz, soul, reggae, bossa nova,
vaporwave e as salas de ambient da madrugada.

Cada estação ganhou cor própria, para a lista ficar legível em qualquer tema.

```sh
mangoamp folk-forward
mangoamp --list
```

A playlist agora fica no disco: as últimas 80 músicas de cada estação vão para
`playlist.json`. Fechar o programa não apaga mais o que tocou.

E o Mangoamp ganhou site: <https://floatingskies.github.io/mangoamp>. Ele é
feito com o **Rust on Rush**, o mesmo framework deste blog. A CI clona o
Trails & Rush e compila o `rush` antes do build, então o site usa a versão do
dia, não um pacote antigo.

O release também mudou. Uma tag publica a versão estável. Um push na `main` e
uma rodada no sábado publicam uma prévia. São seis pacotes, com checksums que
o instalador confere. A versão atual é a v0.3.1.

## Float Suite: perfis de workspace e o MangoLoops

O Float Suite ganhou **perfis de workspace**. Você escolhe o programa que já
conhece, e a interface muda:

| App | Perfis |
| --- | --- |
| Inkling | Photoshop, Photopea, Paint.NET, Illustrator, Inkscape |
| Thesis | Word, Google Docs, LibreOffice Writer |
| Notebase | Notion, Obsidian |
| MangoLoops | FL Studio |

O perfil muda painéis, atalhos e densidade. Não muda o documento. Nesta semana
os perfis também passaram a seguir o tema e a ter um layout de verdade, em vez
de só esconder botão.

O **MangoLoops** é o app novo, e o quinto da suíte: um estúdio de batidas com
sequenciador de passos, piano roll, playlist e mixer. Exporta WAV e guarda o
projeto no seu aparelho. A inspiração é o FL Studio, inclusive no escuro da
tela.

Também corrigi o Thesis: nota de rodapé na exportação, alinhamento de quebra de
página, aspas que escapavam errado e o cursor que ficava preso depois de sair
de uma citação.

Tudo continua sem conta, sem nuvem e sem servidor. O preço é que o backup é
seu. O ganho é que ninguém precisa confiar em mim para guardar um texto.

## O resto de dezembro

No **Trails & Rush**, os dois ports ficaram iguais de novo: rotas por idioma,
arquivos de tradução, feeds, paginação, páginas de tag, build incremental e
recarga ao vivo. Cada entrada agora pode ter um arquivo por idioma, e o build
usa o original quando a tradução falta.

Foi isso que deixou este blog existir em seis idiomas, com 17 posts em cada um.
Também escrevi os quatro TUIs de Arch e Hyprland — packages, services, keybinds
e snapshots — e melhorei as regras de bloqueio do Quiet.

Ainda tenho PRs de dependência abertos no Float Suite, do Dependabot. Não os
juntei ainda, e não vou fingir que sim.

## O que eu levo disso

Um projeto pequeno se prova quando outra pessoa consegue mexer nele. O PR do
narayanls foi o teste mais honesto que o Mangoamp teve até hoje.

Se você usa algum desses programas e sente falta de algo, abra um issue. Diga
o sistema e o que aconteceu. Se souber mexer no código, mande o PR. O pior que
pode acontecer é eu pedir uma mudança — e isso é conversa, não porta fechada.

Obrigado, narayanls.

---
title: "Amriel shell 1.6: a barra do seu jeito"
date: "2026-12-15"
leitura: 5
tags: [linux, design, projetos]
summary: "Prateleira de widgets com arrastar e soltar, menu em duas páginas, um exame de saúde do sistema e widgets novos. O Amriel shell chegou à 1.6.1."
---

O [Amriel shell](https://github.com/floatingskies/amriel-shell) começou como
um exercício de estilo: três referências, um desktop Niri com Noctalia e um
plugin em Luau desenhando tudo dentro do próprio shell. Nas últimas semanas
ele virou a coisa que eu uso todo dia, e a versão 1.6.1 tem mudanças que dão
gosto de contar.

## A prateleira de widgets

A barra agora tem três zonas: **Start**, **Center** e **End**. Cada zona
guarda os seus widgets, e a prateleira (`Mod+Alt+Space`) mostra uma zona por
vez em abas, com a contagem de cada uma.

O melhor pedaço é o arrastar e soltar. Você pega a alça de uma linha e solta
entre duas outras linhas para escolher a posição, ou solta em um dos três
botões de zona para mover o widget de uma vez. Para quem prefere teclado e
clique, as setas continuam lá e um botão troca o widget de zona.

O botão **Add a widget** abre a lista de widgets que ainda não estão na barra.
Clicar em uma linha coloca o widget na zona ativa. E **Reset widgets**
devolve o layout padrão do Amriel, mas pede um segundo clique: um engano não
apaga a sua barra. Tudo salva na hora em `bar.main.start`,
`bar.main.center` e `bar.main.end`, e aparece na barra sem reiniciar nada.

## Menu em duas páginas

O menu do `Mod+Space` tinha virado uma parede de botões. Agora ele tem duas
páginas pequenas: **Quick actions** com o dia a dia (widgets, configurações,
atalhos, apps, captura e sessão) e **Controls** com os interruptores, as
ações de janela e o exame de saúde. A lista completa de apps fica a um clique,
em "Browse all apps".

## Widgets novos

O shelf também ganhou companhia:

- **Focus timer**: Pomodoro de 25/5 com barra de progresso. O tempo sobrevive a
  um recarregamento do plugin e a um reinício do shell, e ele avisa quando um
  ciclo terminou com o shell fechado.
- **Updates**: conta as atualizações pendentes, como o módulo do Omarchy.
  Clica para atualizar, botão direito para conferir de novo.
- **Net speed**: velocidade de download e upload com um gráfico pequeno.
- **Daily spark**: uma linha amigável que muda a cada dia.
- **Media**: lê a faixa atual do MPRIS (`playerctl` ou `gdbus`), do MPD
  (`mpc`) e, se nada responder, dos controles do próprio Noctalia. Mostra
  "No media" em vez de sumir da barra.

## Amriel Doctor

`amriel-doctor` é um exame de saúde do shell. Ele testa as configs do Niri e
do Noctalia, os arquivos do plugin e o estado dele, a camada de fundo do
overview, as ferramentas de mídia e os comandos do dia a dia. Imprime `ok`,
`warn` ou `fail` em cada item e sai com erro quando o problema é sério. Dá
para abrir pelo menu, pelas configurações ou com `/am doctor` no launcher.

## Instalação e segurança

O instalador de uma linha voltou a funcionar: ele apontava para a branch
`main`, mas o repositório usa `master`. Também existe o pacote do Arch e do
CachyOS, com `makepkg -si` e `amriel-install`.

`amriel-blur` e `amriel-corners` mudam desfoque e cantos, e agora escrevem em
um arquivo temporário primeiro. Eles rodam `niri validate` no arquivo novo: se
a checagem falhar, o config antigo fica e o motivo aparece na tela. Um preset
quebrado não deixa mais o Niri sem config válida.

## O que eu mais gosto

O painel de atalhos. Ele lê o `niri/config.kdl` e traduz cada bind para
palavras comuns, com as teclas em destaque. Passar de `Mod+Shift+V` para
"Float or tile the window" economiza uma consulta ao arquivo por dia.

O Amriel continua sendo um projeto pequeno: dotfiles, um plugin e alguns
scripts. É de propósito. Se quiser testar, o repositório está em
[github.com/floatingskies/amriel-shell](https://github.com/floatingskies/amriel-shell)
e o instalador cuida do resto.

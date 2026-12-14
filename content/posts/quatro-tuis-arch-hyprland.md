---
title: "Quatro TUIs para Arch e Hyprland: pacotes, serviços, atalhos e snapshots"
date: "2026-12-14"
leitura: 7
tags: [go, terminal, linux, arch, ferramentas]
summary: "Quatro programas pequenos em Go para tarefas que eu já fazia no terminal: ver pacote, olhar serviço, lembrar atalho e mexer em snapshot."
---

Passei o dia de hoje escrevendo quatro programas. Todos fazem a mesma coisa em
áreas diferentes: pegam uma tarefa que eu já fazia no terminal, com comando
decorado, e transformam numa lista navegável.

São **packages**, **services**, **keybinds** e **snapshots**. Este post é sobre
os quatro.

## O que os quatro têm em comum

Antes das diferenças, o desenho é o mesmo:

- **Go com Bubble Tea, Lip Gloss e Bubbles.** Um binário só, abre em
  milissegundos.
- **Só 16 cores ANSI.** O programa não tem tema próprio: ele herda o do
  terminal. Tokyo Night, Catppuccin, Gruvbox, Nord, Pywal, o que estiver em uso.
- **A mesma gramática de teclas.** `j`/`k` e setas para andar, `g`/`G` para topo
  e fim, `/` para filtrar, `R` para recarregar, `Esc` para limpar, `q` para sair.
- **Diálogo de confirmação** em toda ação que muda o sistema, com `y`/`n`.
- **Ação de sistema com `pkexec` ou `sudo`.** O terminal é liberado para a senha e
  volta em seguida.
- **Uma regra de Hyprland pronta** e um módulo de Waybar no README.

Se você aprendeu um, aprendeu os quatro.

## packages

O `packages` lista o que está instalado com o `pacman` e mostra os metadados
completos do pacote selecionado.

- `a` mostra todos, `e` mostra os explícitos (`-Qe`), `o` os órfãos (`-Qdt`) e
  `m` os estrangeiros, ou seja, os do AUR (`-Qm`).
- `d` remove o pacote selecionado.
- `c` remove os órfãos e limpa o cache com o `paccache`.
- `u` checa atualizações, usando o `checkupdates` do pacman-contrib.

Era a tarefa que eu mais fazia na mão: `pacman -Qdt` para achar órfão,
`paccache -r` para limpar, `pacman -Qi` para lembrar de onde veio o pacote.

## services

O `services` lista units de sistema e de usuário do `systemd` e mostra o journal
da unit selecionada dentro do programa.

Units que falharam aparecem no topo, em vermelho. As de usuário levam `@` antes
do nome.

- `s`, `x` e `r` fazem start, stop e restart.
- `e` liga ou desliga o início no boot.
- `J`/`K` rolam o journal.

O caso de uso é simples: algo parou de funcionar, e eu quero ver o log sem abrir
outro terminal e digitar `journalctl -u` de novo.

## keybinds

O `keybinds` lê os atalhos ativos do Hyprland com `hyprctl binds -j`, cruza os
comentários do `~/.config/hypr/hyprland.conf` e mostra uma tabela pesquisável.

`Enter` executa o atalho selecionado com `hyprctl dispatch`.

Serve para o que todo mundo que usa Hyprland conhece: lembrar qual combinação
abre o quê, sem abrir o arquivo de configuração e procurar.

Tem um limite honesto: o Hyprland 0.5x reporta alguns binds como callbacks com
argumento de índice. Eles aparecem na tabela, mas `Enter` mostra um aviso em vez
de despachar. Prefiro avisar a fingir que funcionou.

## snapshots

O `snapshots` é para Btrfs. Ele detecta `snapper` ou `timeshift`, lista os
snapshots e deixa criar, apagar e ver as instruções de rollback.

- `n` cria um snapshot, pedindo a descrição.
- `d` apaga o selecionado.
- `i` mostra as instruções seguras de rollback.

Se não houver nem `snapper` nem `timeshift`, a tela explica o que instalar, em
vez de mostrar uma lista vazia.

## Por que TUI e não janela

Porque a tarefa já vive no terminal. Um app gráfico para ver log de unit seria
outra janela para gerenciar, outro tema para combinar, outra atualização.

A TUI herda o tema do terminal e abre com uma tecla no Hyprland:

```ini
bind = SUPER SHIFT, P, exec, foot -a packages -e packages
```

E o Waybar ganha um módulo que abre o programa com um clique.

O custo é que a curva de aprendizado é de teclado. O ganho é que o programa abre
em milissegundos e não pede nada além de um terminal.

## Como instalar

Os quatro repositórios ainda são privados, então o comando usa o GitHub CLI
autenticado:

```sh
gh api repos/floatingskies/packages/contents/install.sh \
  -H "Accept: application/vnd.github.raw" | sh
```

O script baixa, compila com Go 1.24.2 ou mais novo e instala em `~/.local/bin`.
Também dá para compilar:

```sh
make build
make install PREFIX=$HOME/.local
```

Dependências: `pacman` no packages, `systemctl` e `journalctl` no services,
`hyprctl` no keybinds, e `snapper` ou `timeshift` no snapshots.

Quando os repositórios ficarem públicos, o `curl` direto do `install.sh` também
funciona.

## O que eu aprendi com o quarto

**Copiar a estrutura é a parte fácil.** Os quatro nasceram do mesmo esqueleto:
lista, detalhe, filtro, ação, confirmação. O trabalho de verdade foi entender o
comando de cada área e quando pedir senha.

**O tema do terminal é o design.** Com 16 cores e sem fonte própria, o programa
fica igual em qualquer setup. Isso vale mais que um visual exclusivo.

**Ferramenta pequena termina.** Os quatro ficaram prontos no mesmo dia, com
README, atalhos e integração. É a vantagem do escopo pequeno.

**Limite na tela, não no README.** O keybinds avisa quando não pode executar. O
snapshots explica quando falta dependência. A pessoa não fica no escuro.

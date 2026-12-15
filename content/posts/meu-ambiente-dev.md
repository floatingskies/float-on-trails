---
title: "Meu ambiente dev: Mint 27, Go e dois frameworks"
date: "2026-12-13"
leitura: 6
tags: [linux, mint, go, python, rust, ambiente]
summary: "O que roda na minha máquina: Linux Mint 27, Go para binário pequeno, Python para editar rápido, Rust para confiar no build. E os temas que eu uso de verdade."
---

Todo mundo que programa tem um ambiente. O meu é menos original do que parece e
mais decidido do que parece. Este post é o retrato dele.

## O sistema: Linux Mint 27

Eu trabalho no **Linux Mint 27 "Adrien"**, com Cinnamon 6.8. Não é pela
novidade: é por previsibilidade. Eu uso o desktop o dia inteiro, e ele precisa
ser leve e fazer o que eu espero sem eu precisar consertar toda semana. O Wayland
deixou de ser experimental nesta versão, e o desktop é o mesmo que eu conheço
desde criança.

Isso não quer dizer que eu fico no mesmo lugar. Eu testo distro porque gosto de
experimentar, e passar a tarde numa instalação que quebra ensina mais do que ler
manual. Meu [distro-journal](https://github.com/floatingskies/distro-journal)
existe para isso: catalogar o que funcionou em cada uma, para não repetir o erro.

Meus temas mais usados, todos para Omarchy e GTK:

| Tema | Por quê |
| --- | --- |
| **Breath of the Wild** | Noite de Hyrule, texto de pergaminho, ciano Sheikah. Cansa menos a vista de madrugada. |
| **Adventure Time** | Azul indigo de Ooo, creme quente, amarelo do Jake. O mais alegre da lista. |
| **Floatiki Aero** | Vidro fosco, fundo teal e accent aqua. Nostalgia do Frutiger Aero feita no Hyprland. |

Os três saem de um `colors.toml` e geram terminal, Neovim, VS Code, btop e shell.
Eu troco de tema quando o dia muda de humor, não quando o print fica bonito.

## As linguagens, e para que serve cada uma

| Linguagem | Uso | Por quê |
| --- | --- | --- |
| **Go** | Binário pequeno e sempre ligado | Compila rápido, roda sem runtime, abre em milissegundos. O Mangoamp é isso. |
| **Python** | Editar e ver na hora | O Python on Trails lê o projeto a cada request. Mudou o template, recarregou. |
| **Rust** | Build que eu confio | O Rush compila para um binário só. `cargo test` e `clippy` antes de publicar. |

### Go

Go entrou pela porta do Mangoamp. Eu queria um tocador de rádio que ficasse
aberto o dia inteiro sem comer memória. Aprendi a gostar da linguagem pelo motivo
errado: ela não tem graça nenhuma, e isso é uma qualidade. Erro explícito, sem
exceção escondida, sem mágica de framework.

### Python on Trails

Python é onde eu escrevo mais rápido. `trails serve` na porta 4000, salvar o
arquivo, apertar F5. Quando estou escrevendo texto ou testando layout, não quero
esperar compilação. O blog que você está lendo é feito com ele.

### Rust on Rush

Rust é para o que precisa durar. O mesmo framework existe em Rust, com a mesma
convenção, e o guia é construído com ele no CI. O ciclo:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Se os três primeiros passam, eu confio no que o último gera.

## O resto do ambiente

Configuração de desktop em Nix: `kde-nix` para KDE e `swayhome-nix` para NixOS
com Sway. O [omadeb-dotfiles](https://github.com/floatingskies/omadeb-dotfiles)
instala um desktop Tokyo Night em Debian GNOME sem `sudo`, para máquina que não é
minha.

Fora isso: terminal, `git` e um editor. Não tenho uma pilha de dez ferramentas.
Quanto menos peça móvel, menos coisa quebra na sexta-feira.

## Música para aquietar

Eu trabalho ouvindo música. Não é preferência de estilo de vida; é necessidade.
Sou autista, e som constante ajuda a aquietar a cabeça e a deixar o foco em uma
coisa só. Silêncio, para mim, é barulho interno.

Por isso o Mangoamp existe. Lofi, ambient, synthwave, chiptune. Sem anúncio, sem
login, sem algoritmo decidindo por mim. Uma lista de estações e um botão de play.
A música certa não muda o que eu faço; ela deixa eu fazer.

## Como um dia se parece

1. Abre o terminal e o Mangoamp.
2. Escolhe uma estação.
3. Lê o issue, abre o projeto.
4. `serve`, edita, testa.
5. `cargo test` antes de commitar.
6. Escreve a documentação daquilo que acabou de fazer.

Não tem reunião. Tem interrupção de mim mesmo, porque uma ideia puxa a outra. O
ambiente é chato de propósito: ele existe para eu não pensar nele.

Se quiser copiar alguma coisa, os repositórios estão no
[GitHub](https://github.com/floatingskies). O tema eu troco. O fluxo, não.

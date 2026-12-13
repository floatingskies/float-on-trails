---
title: "Meu ambiente dev: Omarchy, Go e dois frameworks"
date: "2026-12-13"
leitura: 7
tags: [linux, omarchy, go, python, rust, ambiente]
summary: "O que roda na minha máquina: Omarchy, Go para binário pequeno, Python para editar rápido, Rust para confiar no build. E os temas que eu uso de verdade."
---

Todo mundo que programa tem um ambiente. O meu é menos original do que parece e
mais decidido do que parece. Este post é o retrato dele.

## O sistema: Omarchy

Eu trabalho no Omarchy, a base Arch com Hyprland. Não é pela novidade: é pela
velocidade de ajustar uma coisa sem reiniciar o mundo. Eu uso o desktop o dia
inteiro, então ele precisa ser previsível e leve.

Isso não quer dizer que eu fico no mesmo desktop. Eu testo distro porque gosto
de experimentar. E porque, admito, tenho um lado masoquista: passar a tarde
numa instalação que quebra ensina mais do que uma tarde lendo manual. Meu
[distro-journal](https://github.com/floatingskies/distro-journal) existe para
isso: catalogar o que funcionou em cada uma, para não repetir o erro.

Os três temas que eu mais usei até hoje:

| Tema | Por quê |
| --- | --- |
| **Breath of the Wild** | Noite de Hyrule, texto de pergaminho, ciano Sheikah. Cansa menos a vista de madrugada. |
| **Adventure Time** | Azul indigo de Ooo, creme quente, amarelo do Jake. O mais alegre da lista. |
| **Floatiki Aero** | Vidro fosco, fundo teal e accent aqua. Nostalgia do Frutiger Aero feita no Hyprland. |

Os três saem de um `colors.toml` e geram terminal, Neovim, VS Code, btop e o
shell. Eu troco de tema quando o dia muda de humor, não quando o print fica
bonito.

## As linguagens, e para que serve cada uma

Eu uso três linguagens no dia a dia, e cada uma tem um papel claro.

| Linguagem | Uso | Por quê |
| --- | --- | --- |
| **Go** | Binário pequeno e sempre ligado | Compila rápido, roda sem runtime, abre em milissegundos. O Mangoamp é isso. |
| **Python** | Editar e ver na hora | O Python on Trails lê o projeto a cada request. Mudou o template, recarregou. |
| **Rust** | Build que eu confio | O Rush compila para um binário só. `cargo test` e `clippy` antes de publicar. |

### Go

Go entrou pela porta do Mangoamp. Eu queria um tocador de rádio que ficasse
aberto o dia inteiro sem comer memória. Aprendi a gostar da linguagem pelo
motivo errado: ela não tem graça nenhuma, e isso é uma qualidade. Tratamento de
erro explícito, sem exceção escondida, sem mágica de framework.

### Python on Trails

O Python é onde eu escrevo mais rápido. O `trails serve` na porta 4000, salvar
o arquivo, apertar F5. Quando eu estou escrevendo texto ou testando layout, eu
não quero esperar compilação.

O blog que você está lendo é feito com ele.

### Rust on Rush

O Rust é para o que precisa durar. O mesmo framework existe em Rust, com a
mesma convenção, e o guia do site é construído com ele no CI. O ciclo é:

```bash
cargo test
cargo fmt --check
cargo clippy --all-targets
cargo build --release
```

Se os três primeiros passam, eu confio no que o último gera.

## O resto do ambiente

Configuração de desktop em Nix: `kde-nix` para KDE e `swayhome-nix` para
NixOS com Sway. Já o `omadeb-dotfiles` instala um desktop Tokyo Night em Debian
GNOME sem `sudo`, para máquina que não é minha.

Fora isso: terminal, `git` e um editor. Não tenho uma pilha de dez ferramentas.
Quanto menos peça móvel, menos coisa quebra na sexta-feira.

## Música para aquietar

Eu trabalho ouvindo música. Isso não é preferência de estilo de vida. É
necessidade: eu sou autista, e som constante ajuda a aquietar a cabeça e a
deixar o foco em uma coisa só. Silêncio, para mim, é barulho interno.

Por isso o Mangoamp existe. Lofi, ambient, synthwave, chiptune. Sem anúncio, sem
login, sem algorítmo decidindo por mim. Uma lista de estações e um botão de
play. A música certa não muda o que eu faço; ela deixa eu fazer.

## Como um dia se parece

1. Abre o terminal e o Mangoamp.
2. Escolhe uma estação.
3. Lê o issue, abre o projeto.
4. `serve`, edita, testa.
5. `cargo test` antes de commitar.
6. Escreve a documentação daquilo que acabou de fazer.

Não tem reunião. Tem interrupção de mim mesmo, porque uma ideia puxa a outra.
O ambiente é chato de propósito: ele existe para eu não pensar nele.

Se você quiser copiar alguma coisa, os repositórios estão no
[GitHub](https://github.com/floatingskies). O tema eu troco. O fluxo, não.

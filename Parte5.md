# Branches e colaboração
Até agora, trabalhámos apenas na versão principal do nosso projeto. No entanto, quando desenvolvemos projetos maiores ou trabalhamos em equipa, nem sempre queremos alterar diretamente a versão principal.

Para resolver este problema, o Git permite criar **branches**, ou seja, linhas de desenvolvimento independentes.

## O que é uma branch?
Uma branch é uma linha de desenvolvimento que permite trabalhar em alterações sem modificar imediatamente a versão principal do projeto.

Por exemplo, imagina que estás a desenvolver um website e pretendes acrescentar uma galeria de imagens.

Em vez de alterares diretamente a versão principal, podes criar uma branch específica para essa funcionalidade.

A branch principal chama-se normalmente `main`.

Exemplo:

```text
main
 |
 |--- feature/galeria
 |
 |--- feature/contactos
 |
 |--- feature/design
```

Cada branch pode conter alterações diferentes, que posteriormente podem ser integradas na branch principal.

## Consultar as branches existentes — git branch

Para consultar as branches existentes no repositório, executa:

```bash
git branch
```

A branch que está a ser usada aparece identificada com um asterisco (`*`).

Por exemplo:

```text
* main
```

Isto significa que está a ser usada atualmente na branch `main`.

## Criar uma nova branch

Para criar uma branch, utilizamos:

```bash
git branch nome-da-branch
```

Por exemplo:

```bash
git branch feature/galeria
```

Este comando cria uma nova branch, mas não muda automaticamente para ela.

Para mudar para a nova branch, utilizamos:

```bash
git switch feature/galeria
```

Também podemos criar uma branch e mudar imediatamente para ela através de um único comando:

```bash
git switch -c feature/galeria
```

## Mudar entre branches

Para mudar de branch, utilizamos:

```bash
git switch nome-da-branch
```

Por exemplo, para regressar à branch principal:

```bash
git switch main
```

As alterações registadas em cada branch ficam associadas à respetiva linha de desenvolvimento.

**Atenção:** antes de mudar de branch, é necessário guardar e organizar as alterações feitas. O Git pode impedir a mudança quando existem alterações locais que seriam perdidas ou entrariam em conflito.

## Integrar alterações — git merge

Depois de desenvolvermos uma funcionalidade numa branch, podemos querer integrá-la na versão principal do projeto.

Para isso, utilizamos o comando `git merge`.

Vamos imaginar que desenvolvemos uma galeria de imagens na branch `feature/galeria` e queremos integrar essa funcionalidade na branch `main`.

**Passo 1 — Mudar para a branch principal**

```bash
git switch main
```

**Passo 2 — Integrar as alterações**

```bash
git merge feature/galeria
```

O Git irá tentar integrar as alterações da branch `feature/galeria` na branch atual (`main`).

Se não existirem conflitos, a integração será concluída.

## Eliminar uma branch

Depois de integrar uma funcionalidade, podemos eliminar a branch que já não precisamos.

Para eliminar uma branch local:

```bash
git branch -d feature/galeria
```

A opção `-d` permite eliminar uma branch que já tenha sido integrada.

Não devemos eliminar branches que ainda contenham trabalho que pretendemos conservar.

## Enviar uma branch para o GitHub

Até agora, criámos branches apenas no nosso computador.

Se quisermos disponibilizar uma branch no GitHub, precisamos de a enviar para o repositório remoto.

Utilizamos:

```bash
git push -u origin feature/galeria
```

Neste comando:

- `push` envia os commits para o GitHub.
- `origin` identifica o repositório remoto.
- `feature/galeria` identifica a branch que queremos enviar.
- `-u` estabelece a ligação de acompanhamento entre a branch local e a remota.

Depois desta primeira operação, podemos normalmente utilizar apenas:

```bash
git push
```

## O que é um Pull Request?

Um **Pull Request (PR)** é uma funcionalidade do GitHub que permite propor a integração das alterações de uma branch noutra branch.

Por exemplo, depois de desenvolvermos uma funcionalidade na branch `feature/galeria`, podemos criar um Pull Request para propor a sua integração na branch `main`.

Um Pull Request permite:

- Apresentar as alterações realizadas.
- Consultar o código modificado.
- Discutir possíveis melhorias.
- Pedir a revisão do trabalho.
- Aprovar e integrar as alterações.

**Importante:** um Pull Request não é o mesmo que o comando `git pull`.

- `git pull`: obtém e integra alterações de um repositório remoto.
- `Pull Request`: proposta de integração de alterações entre branches no GitHub.

## O que são conflitos?
Um conflito acontece quando o Git não consegue integrar automaticamente determinadas alterações.
Por exemplo, duas pessoas podem modificar a mesma parte de um ficheiro de formas diferentes.
Quando isso acontece, o Git pede que alguém analise as alterações e escolha como resolver o conflito.
No VS Code, os conflitos podem ser identificados e resolvidos através da interface de comparação de alterações.
Depois de resolver o conflito, é necessário preparar as alterações e concluir o commit de integração, quando aplicável.

## Exercício prático — Criar e integrar uma branch

Vamos utilizar o website que desenvolvemos anteriormente.

**Objetivo:** criar uma nova funcionalidade sem alterar diretamente a branch principal.

**Passo 1 — Confirmar que estamos na branch principal**

```bash
git switch main
```

**Passo 2 — Criar uma branch**

```bash
git switch -c feature/sobre-mim
```

**Passo 3 — Alterar o website**

Abre o ficheiro `index.html` e acrescenta uma nova secção dentro do elemento `<main>`:

```html
<section>
    <h2>Sobre mim</h2>
    <p>Sou aluno N. xxxxxx.</p>
</section>
```

**Passo 4 — Guardar as alterações**

```bash
git add .
git commit -m "Adicionar secção sobre mim"
```

**Passo 5 — Enviar a branch para o GitHub**

```bash
git push -u origin feature/sobre-mim
```

**Passo 6 — Regressar à branch principal**

```bash
git switch main
```

**Passo 7 — Integrar as alterações**

```bash
git merge feature/sobre-mim
```

**Passo 8 — Enviar a versão atualizada para o GitHub**

```bash
git push
```

**Passo 9 — Confirmar o resultado**

Abre o repositório no GitHub e verifica se a nova secção está presente na versão principal do projeto.

## Exercício complementar — Pull Request

Se quiseres experimentar o processo de colaboração através do GitHub:

1. Cria uma nova branch.
2. Faz uma alteração num dos ficheiros.
3. Cria um commit.
4. Envia a branch para o GitHub.
5. Abre o teu repositório no GitHub.
6. Seleciona **Compare & pull request**, se essa opção aparecer.
7. Preenche o título e a descrição do Pull Request.
8. Cria o Pull Request.
9. Analisa as alterações apresentadas.
10. Seleciona **Merge pull request** e confirma a integração.

Neste exercício, estás a propor alterações ao teu próprio repositório. Num projeto de equipa, o Pull Request permite que outras pessoas analisem o teu trabalho antes de este ser integrado.

## Resumo dos comandos

| Comando | Função |
|---|---|
| `git branch` | Consultar branches |
| `git branch nome` | Criar uma branch |
| `git switch nome` | Mudar de branch |
| `git switch -c nome` | Criar e mudar de branch |
| `git merge nome` | Integrar uma branch na atual |
| `git branch -d nome` | Eliminar uma branch local |
| `git push -u origin nome` | Enviar uma branch para o GitHub |
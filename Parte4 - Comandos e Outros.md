# Comandos Git, commits e sincronização
O Git permite guardar diferentes versões do projeto através de registos chamados **commits**.

## 5.1. Como funciona o processo de controlo de versões?
Quando alteramos um ficheiro, o Git identifica as modificações realizadas. No entanto, essas alterações não são automaticamente guardadas no histórico do projeto.

O processo habitual envolve três etapas:

1. **Working Directory:** área onde trabalhamos e modificamos os ficheiros.
2. **Staging Area:** área onde selecionamos as alterações que queremos incluir no próximo commit.
3. **Repository:** local onde ficam registados os commits e o histórico do projeto.

O processo pode ser representado da seguinte forma:

```text
Working Directory
       |
       | git add
       v
  Staging Area
       |
       | git commit
       v
 Local Repository
       |
       | git push
       v
Remote Repository (GitHub)
```

## Consultar o estado do projeto — git status
O comando `git status` permite consultar o estado atual do repositório.

No terminal integrado do VS Code, executa:

```bash
git status
```

Este comando permite identificar:

- Ficheiros novos que ainda não estão a ser acompanhados pelo Git.
- Ficheiros que foram modificados.
- Alterações preparadas para o próximo commit.
- Se existem alterações locais por enviar para o GitHub.

É um dos comandos mais úteis e deve ser utilizado frequentemente.

## Preparar alterações — git add
Antes de criar um commit, precisamos de indicar ao Git quais as alterações que queremos incluir.

Para preparar um ficheiro específico:

```bash
git add index.html
```

Para preparar todos os ficheiros modificados e novos:

```bash
git add .
```

Depois de executar o comando, podemos voltar a consultar o estado do projeto:

```bash
git status
```

Os ficheiros preparados aparecem na secção *Changes to be committed*.

**Nota:** o comando `git add` não cria uma versão definitiva do projeto. Apenas prepara as alterações para serem incluídas num commit.

## Guardar alterações — git commit
Para criar um commit, utilizamos:

```bash
git commit -m "Descrição das alterações"
```

Por exemplo:

```bash
git commit -m "Nova versão ataulizada"
```

A opção `-m` permite escrever uma mensagem que descreve as alterações realizadas.

## Consultar o histórico — git log

Podemos consultar os commits realizados através do comando:

```bash
git log
```

Este comando apresenta informações como:

- Identificador do commit.
- Autor.
- Data.
- Mensagem do commit.

Para apresentar um histórico mais compacto:

```bash
git log --oneline
```

## Enviar alterações para o GitHub — git push

Para enviar os commits para o GitHub, utilizamos:

```bash
git push
```

Este comando envia os commits locais para o repositório remoto associado ao projeto.

Depois de executar o comando, podemos atualizar a página do repositório no GitHub e verificar se os ficheiros e as alterações já aparecem online.

## Obter alterações do GitHub — git pull

Quando trabalhamos em equipa, outras pessoas podem realizar alterações no mesmo repositório.

Para obter e integrar as alterações do repositório remoto no nosso projeto local, utilizamos:

```bash
git pull
```

Este comando permite manter a nossa cópia local atualizada. Se existirem alterações locais incompatíveis com as alterações remotas, poderá ser necessário resolver conflitos antes de concluir a integração.

## Diferença entre os principais comandos

| Comando | Função |
|---|---|
| `git status` | Consultar o estado do projeto |
| `git add` | Preparar alterações |
| `git commit` | Registar alterações localmente |
| `git log` | Consultar o histórico |
| `git push` | Enviar commits para o GitHub |
| `git pull` | Obter e integrar alterações do GitHub |

## Realizar o primeiro commit

Vamos agora aplicar os comandos ao projeto que criámos na parte anteiror.

**Passo 1 — Alterar o projeto**

Abre o ficheiro `index.html` e acrescenta uma nova informação dentro da secção `<main>`.

Por exemplo:

```html
<p>Utilizando Git e GitHub.</p>
```

**Passo 2 — Consultar o estado**

No terminal, executa:

```bash
git status
```

Deverás aparecer que o ficheiro `index.html` foi modificado.

**Passo 3 — Preparar as alterações**

Executa:

```bash
git add .
```

**Passo 4 — Criar o commit**

Executa:

```bash
git commit -m "Atualizar conteúdo da página inicial"
```

**Passo 5 — Enviar para o GitHub**

Executa:

```bash
git push
```

**Passo 6 — Confirmar**

Abre o teu repositório no GitHub e atualiza a página.

Deverás conseguir observar as alterações realizadas no ficheiro `index.html` e o novo commit no histórico.

## Utilizar o Git através do VS Code

Também podemos realizar estas operações sem escrever os comandos manualmente.

Abre a área **Source Control** (`Ctrl + Shift + G`).

Nesta área podes:

1. Consultar os ficheiros modificados.
2. Selecionar o símbolo `+` junto de um ficheiro para o preparar (*Stage Changes*).
3. Escrever uma mensagem na caixa de texto destinada ao commit.
4. Selecionar **Commit** para registar as alterações.
5. Utilizar a opção **Sync Changes** ou **Push** para sincronizar o projeto com o GitHub.
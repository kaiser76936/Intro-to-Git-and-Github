# Git e Visual Studio Code

Agora que já temos o Git instalado, uma conta GitHub e um repositório criado, vamos começar a trabalhar através do Visual Studio Code (VS Code).

O Visual Studio Code é um editor de código que permite desenvolver projetos em diferentes linguagens de programação. Também possui integração com Git, permitindo gerir alterações e repositórios sem sair do editor.

## Instalação do Visual Studio Code
Se ainda não tens o Visual Studio Code instalado:

1. Aceder a https://code.visualstudio.com/
2. Descarrega a versão adequada (por norma a do windows 64 bits).
3. Executa o instalador.
4. Mantém as opções predefinidas e conclui a instalação.

Depois de instalado, abrir o Visual Studio Code.

## Conhecer a interface
Ao abrir o VS Code, vais encontrar várias áreas importantes:

- **Explorer:** permite navegar pelos ficheiros e pastas do projeto.
- **Search:** permite procurar texto nos ficheiros.
- **Source Control:** permite gerir as alterações através do Git.
- **Run and Debug:** permite executar e depurar programas.
- **Extensions:** permite instalar extensões que acrescentam funcionalidades ao editor.
- **Terminal:** permite executar comandos diretamente no VS Code.

A área que vamos utilizar frequentemente é o **Source Control**, identificada pelo símbolo de ramificações.

## Clonar um repositório do GitHub
Clonar um repositório significa criar uma cópia local de um repositório remoto, incluindo os ficheiros e o histórico de versões.

Vamos descarregar para o computador o repositório que criámos na Parte 3.

**Passo 1 — Copiar o endereço do repositório**
1. Abre o teu repositório no GitHub.
2. Seleciona o botão **Code**.
3. Escolhe a opção **HTTPS**.
4. Copia o endereço apresentado.

O endereço terá um formato semelhante a:

```text
https://github.com/username/o-meu-projeto.git
```

**Passo 2 — Clonar através do VS Code**

1. Abre o Visual Studio Code.
2. Abre o terminal.
3. Escreve `Git: Clone` e adiciona o endereço do repositório que copiaste.
6. Escolhe a pasta do computador onde pretendes guardar o projeto.
7. Quando o VS Code perguntar se queres abrir o repositório clonado, seleciona **Open**.

**Passo 3 — Confirmar o resultado**
No Explorer, deverás encontrar o ficheiro `README.md` que criaste anteriormente no GitHub.

## Criar os primeiros ficheiros do projeto

Vamos criar uma pequena página Web para utilizar nos próximos exercícios.

**Passo 1 — Criar o ficheiro HTML**

1. No Explorer, seleciona o ícone para criar um novo ficheiro.
2. Dá-lhe o nome `index.html`.
3. Introduz o seguinte código:

```html
<!DOCTYPE html>
<html lang="pt">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>O Meu Projeto</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header>
        <h1>Primeiro Projeto</h1>
    </header>

    <main>
        <p>Este é o meu primeiro projeto com Git e GitHub.</p>
    </main>
</body>
</html>
```

**Passo 2 — Criar o ficheiro CSS**

1. Cria um novo ficheiro chamado `style.css`.
2. Introduz o seguinte código:

```css
body {
    font-family: Arial, sans-serif;
    background-color: #f2f2f2;
    margin: 0;
    padding: 40px;
}

header {
    text-align: center;
    color: #333;
}

main {
    max-width: 600px;
    margin: 30px auto;
    padding: 20px;
    background-color: white;
    border-radius: 8px;
}
```

**Passo 3 — Guardar os ficheiros**

Guarda os ficheiros através de `Ctrl + S`.

A estrutura do projeto deverá ser semelhante a esta:

```text
primeiro-projeto/
│
├── index.html
├── style.css
└── README.md
```

## 4.5. Conhecer o Source Control

O VS Code possui uma interface gráfica que permite utilizar o Git sem escrever todos os comandos manualmente.

Abre a área **Source Control**, através do ícone na barra lateral ou do atalho:

`Ctrl + Shift + G`

Nesta área podes consultar as alterações realizadas nos ficheiros do projeto.

Por exemplo, após a criação dos ficheiros `index.html` e `style.css`, eles deverão aparecer como ficheiros novos ou não acompanhados (*Untracked* e a verde).

## 4.6. Terminal integrado do VS Code

Também podemos executar comandos Git diretamente no Visual Studio Code.
Podemos executar os mesmos comandos que utilizámos anteriormente no Git Bash ou PowerShell.

Por exemplo:

```bash
git status
```

Este comando permite consultar o estado atual do repositório.
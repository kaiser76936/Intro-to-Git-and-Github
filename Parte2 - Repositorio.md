# GitHub: conta e primeiro repositório
## Criar uma conta GitHub
**Aceder ao GitHub**

Abrir o seguinte endereço: https://github.com

**Criar uma conta**

1. Seleciona a opção **Sign up**.
2. Introduz o teu endereço de e-mail.
3. Cria uma palavra-passe.
4. Escolhe um nome de utilizador.
5. Segue as instruções apresentadas para concluir o registo e verificar o endereço de e-mail.

**Atenção:** é recomendado escolher um nome de utilizador adequado, uma vez que poderá ser utilizado para identificar os projetos e trabalhos na plataforma.

## Conhecer a plataforma
Existem várias áreas importantes:

- **Dashboard:** página inicial, onde podes verificar os teus repositórios e a atividade na plataforma.
- **Repositórios:** lista dos repositórios criados ou aos quais tens acesso.
- **Explore:** permite descobrir projetos públicos desenvolvidos por outras pessoas.
- **Your profile:** apresenta a tua atividade e os teus projetos públicos.

## Criar o primeiro repositório
Um repositório (*repository* ou *repo*) é o espaço onde ficam armazenados os ficheiros de um projeto e o histórico de alterações do mesmo.

**Passo 1 — Criar um repositório**

1. No GitHub, seleciona o botão **New** na área dos repositórios ou utiliza o menu de criação através do símbolo `+`.
2. Seleciona **New repository**.

**Passo 2 — Configurar o repositório**

Preenche os seguintes campos:

| Descrição | Exemplo |
|---|---|---|
| Nome do repositório | Repo1 |
| Breve descrição | usem a vossa criatividade :) |
| Visibilidade | Public |

Na visibilidade, existem duas opções principais:

- **Public:** qualquer pessoa pode consultar o repositório.
- **Private:** apenas o proprietário e as pessoas autorizadas podem consultar o repositório.

Aqui vamos utilizar um repositório público.

**Passo 3 — Adicionar um README**
Seleciona a opção **Add a README file**.

O README é um ficheiro utilizado para apresentar e documentar um projeto.

É frequente conter:
- Nome do projeto.
- Descrição.
- Objetivos.
- Tecnologias utilizadas.
- Instruções de instalação e utilização.

**Passo 4 — Finalizar o repositório**
Seleciona **Create repository**. E está criado o repositório GitHub.

## Conhecer a estrutura de um repositório
Depois da criação, vais encontrar uma página semelhante à seguinte:

- **Code:** apresenta os ficheiros e pastas do projeto.
- **Issues:** permite registar problemas, tarefas ou sugestões.
- **Pull requests:** permite propor alterações para serem integradas no projeto.
- **Actions:** permite automatizar tarefas e processos.
- **Settings:** permite configurar o repositório.

Na área principal é possivel consultar o histórico de commits e o ficheiro README.

## O que é o ficheiro .gitignore?
O `.gitignore` é um ficheiro utilizado para indicar ao Git quais os ficheiros ou pastas que não devem ser incluídos no controlo de versões.

Por exemplo, podemos querer ignorar:

- Ficheiros temporários.
- Ficheiros gerados automaticamente.
- Pastas de dependências.
- Ficheiros com configurações locais.

Exemplo de conteúdo:

```gitignore
# Ficheiros temporários
*.tmp

# Pastas de dependências
node_modules/

# Ficheiros de configuração local
.env
```

**Atenção:** o `.gitignore` não remove ficheiros que já estejam a ser controlados pelo Git. Também não substitui boas práticas de segurança: nunca se deve publicar palavras-passe, tokens ou outras credenciais.
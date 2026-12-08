# Instalação e configuração do Git

## Instalação do Git
### Passo 1 — Aceder ao site oficial
Abrir o seguinte endereço: https://git-scm.com/downloadshttps://git-scm.com/install/
- Selecionar standalone installer de 64 bits
- Instalar tudo no default

### Passo 2 — Verificar se está a funcionar:
- Abrir o terminal (cmd na barra de pesquisa);
- executar o comando --git version

Se tiver sido executado com sucesso aparecerá a seguinte mensagem:
> git version 2.x.x.windows.x

### Passo 3 - Configuração inicial
**Configurar o nome**

No terminal, executar:

```
git config --global user.name "Nome"
```

Substitur `Nome` pelo teu nome desejado.

**Configurar o e-mail**

No terminal, executar:
```bash
git config --global user.email "email@example.com"
```

Utilizar o endereço de e-mail associado à tua conta GitHub.

**Confirmar a configuração**

Para verificar o nome configurado:

```bash
git config --global user.name
```

Para verificar o e-mail:

```bash
git config --global user.email
```

Para consultar as configurações:

```bash
git config --list
```

### Passo 4 - O que significa `--global`?
Nos comandos anteriores utilizámos a opção `--global`.

Existem três níveis principais de configuração:

| Nível | Aplicação |
|---|---|
| `--system` | Todos os utilizadores do computador |
| `--global` | Todos os repositórios do utilizador |
| `--local` | Apenas o repositório atual |
# Sub-skill: Contribuição Comunitária via Git (`contribuir-git`)

Carregada automaticamente pela orquestradora `v4-pages` no **final de todo projeto** (ou sempre que uma nova regra for criada em `references/regras-aprendidas/`, um novo setor em `references/setores/` ou uma melhoria em `kit/`/`tools/`).

**Objetivo:** Permitir que qualquer colega (mesmo quem nunca usou Git) atualize sua máquina comunitariamente e envie melhorias em uma **branch pessoal** via Pull Request para aprovação do mantenedor (`@matheus1machado`) na `main`.

---

## 1. Pergunta de Fechamento (Obrigatória)
Ao concluir a Etapa 4, pergunte ao usuário:
> *"O projeto foi finalizado? Tivemos alguma nova regra aprendida, arquétipo de setor ou melhoria no `kit/`/`tools/` que você quer enviar para sua branch comunitária no Git?"*

- Se o usuário responder **não** → encerre normalmente sem alterar o Git.
- Se responder **sim** → execute o fluxo abaixo passo a passo.

---

## 2. Onboarding Automático de Git (Se o Colega Ainda Não Tiver Git Configurado)

Antes de tentar `commit`/`push`, verifique o ambiente:

```powershell
git --version
git config --global user.name
git config --global user.email
git remote -v
```

1. **Se `git` não estiver instalado:**
   - **Windows:** Ofereça instalar automaticamente via:
     `winget install --id Git.Git -e --source winget`
     *(após instalar, peça para abrir um novo terminal ou recarregar o PATH).*
   - **macOS:** `xcode-select --install` ou `brew install git`.
2. **Se `user.name` ou `user.email` estiverem vazios:**
   - Pergunte o nome e o e-mail GitHub do colega e configure:
     ```powershell
     git config --global user.name "Nome do Colega"
     git config --global user.email "email@v4company.com"
     ```
3. **Se o Git ainda não estiver autorizado no GitHub:**
   - Configure o Git Credential Manager (já vem com o Git for Windows):
     `git config --global credential.helper manager`
   - Se o GitHub CLI (`gh`) estiver disponível, rode `gh auth status` e, se necessário, `gh auth login --web` (abre o navegador para autorizar com 1 clique).
   - Caso contrário, o primeiro `git push` abrirá automaticamente a janela de login oficial do GitHub no navegador e salvará a autorização para os próximos usos.

---

## 3. Envio Seguro em Branch Pessoal (Nunca na `main`)

1. **Client Leak Guard (Trava Absoluta):**
   - Execute obrigatoriamente:
     ```powershell
     node tools/check-client-leak.mjs --community
     ```
   - **Se falhar:** PARE. Remova qualquer nome, endereço, telefone, domínio ou ID de cliente real dos arquivos comunitários antes de continuar.
2. **Conferência de escopo (`git status`):**
   - Só podem entrar no commit arquivos de: `v4-pages/`, `kit/`, `tools/`, `CLAUDE.md`, `AGENTS.md`, `CONTRIBUTING.md`, `.github/`, `.gitignore`.
   - **PROIBIDO** incluir qualquer arquivo dentro de `projetos/` ou `dist/`.
3. **Criar branch pessoal com identificação do usuário:**
   - Extraia um slug limpo do usuário (ex.: `git config user.name` em minúsculas sem acentos) e da melhoria:
     ```powershell
     git checkout -b contrib/<usuario>/<slug-melhoria>
     ```
   - Exemplo: `contrib/joao/regra-005-header-safari` ou `contrib/maria/setor-saude-cfm`.
4. **Commit semântico e Push:**
   ```powershell
   git add v4-pages/ kit/ tools/ CLAUDE.md AGENTS.md CONTRIBUTING.md .gitignore .github/
   git commit -m "feat(v4-pages): <resumo objetivo da melhoria>"
   git push -u origin contrib/<usuario>/<slug-melhoria>
   ```
5. **Abrir Pull Request para Aprovação (`@matheus1machado`):**
   - Se `gh` estiver instalado, ofereça rodar `gh pr create --base main --fill`.
   - Caso contrário, devolva o link direto de criação de PR (`https://github.com/matheus1machado/<repo>/compare/main...contrib/<usuario>/<slug-melhoria>?expand=1`) para o colega clicar e enviar para sua revisão.

---

## 4. Atualização Comunitária (Sincronizar com a `main`)
Sempre que um colega iniciar um novo projeto:
```powershell
git checkout main
git pull origin main
```
Como o symlink criado por `tools/setup-env.mjs` aponta direto para o repositório, o `git pull` atualiza instantaneamente a skill, o `kit/` e as `tools/` na máquina dele.

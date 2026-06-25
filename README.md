# Design System Audit 🔍

Um plugin para o Figma projetado para realizar auditorias detalhadas no uso de tokens do seu Design System. Ele verifica rapidamente quais propriedades utilizam variáveis (tokens) do sistema e quais possuem valores fixos (hardcoded), ajudando você a substituí-los automaticamente pelos tokens corretos.

---

## 🎨 Para Designers

Manter a consistência de um Design System pode ser desafiador. Este plugin ajuda a garantir que seus designs sigam as diretrizes estabelecidas.

**O que o plugin faz:**
- **Auditoria Instantânea:** Selecione um frame e o plugin fará uma varredura completa.
- **Identificação de Valores Fixos:** Descubra cores, espaçamentos e tipografias que não estão utilizando as variáveis do Design System.
- **Correção Inteligente:** O plugin sugere o token correto para valores fixos e permite aplicá-lo com um único clique.
- **Análise de Escopo:** Alerta quando um token é usado de forma incorreta (ex: variável de espaçamento aplicada em uma cor de borda).

**Propriedades Auditadas:**
- Cores de preenchimento (Fills) e contornos (Strokes)
- Opacidade
- Arredondamento de cantos (Corner Radius)
- Espaçamentos (Padding, Gap)
- Tipografia (Tamanho da fonte, Espaçamento de letras, Altura de linha)

---

## 💻 Para Desenvolvedores

O Design System Audit é desenvolvido utilizando o framework `@create-figma-plugin`, com interface construída em **Preact** e tipagem estática com **TypeScript**.

### Arquitetura do Projeto

O plugin utiliza a arquitetura padrão do Figma, que opera em dois contextos isolados comunicando-se via mensagens:

1. **Plugin Sandbox (`src/code.ts`):** Tem acesso direto à API do Figma (`figma.*`). É o responsável por ler a árvore de nós, identificar as propriedades de design, buscar as variáveis (tokens) disponíveis e aplicar as alterações no arquivo.
2. **UI Iframe (`src/ui-entry.tsx` & `src/components/`):** A interface com o usuário, renderizada no navegador via DOM usando Preact. Cuida do estado da aplicação, visualização dos dados da auditoria e interações do usuário.

### Estrutura de Diretórios

```
design-system-audit/
├── src/
│   ├── audit/          # Lógica de escaneamento e substituição (scanner.ts e replacer.ts)
│   ├── components/     # Componentes da interface em Preact (App, Lista de Auditoria, etc.)
│   ├── types/          # Definições de tipos TypeScript compartilhados entre UI e Sandbox
│   ├── code.ts         # Ponto de entrada do Sandbox do Figma
│   └── ui-entry.tsx    # Ponto de entrada da Interface (Iframe)
├── PLANNING.md         # Documentação de planejamento e decisões de arquitetura originais
└── package.json        # Dependências e scripts do projeto
```

### Como executar localmente

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Compile o plugin em modo de observação (watch):**
   Para desenvolvimento contínuo:
   ```bash
   npm run watch
   ```

3. **No Figma:**
   - Vá para o menu `Plugins` > `Manage plugins...` ou acesse através da aba de Desenvolvimento.
   - Clique em `+` (Create new plugin) > `Import plugin from manifest...`.
   - Selecione o arquivo `manifest.json` na raiz deste projeto.
   - Agora, você pode abrir o plugin no Figma e testá-lo. As alterações no código serão recompiladas automaticamente, basta reabrir o plugin (ou utilizar o atalho de recarregar) para visualizar as atualizações.

### Construir para Produção

Para gerar a versão minificada e final:
```bash
npm run build
```

---

## 🚀 Próximos Passos (Roadmap)

- [ ] Suporte para variáveis vindas de bibliotecas externas (Library variables).
- [ ] Suporte a variáveis e binds aninhados em Efeitos (Sombra, Blur, etc).
- [ ] Resolução de alias de variáveis através de múltiplos níveis visível na interface.
- [ ] Exportação do relatório de auditoria para formatos CSV/JSON.

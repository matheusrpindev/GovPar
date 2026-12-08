# Painel de indicadores · Elas no Comando

Painel web que compara o **previsto** no plano de trabalho com o **realizado** em cada execução do programa Elas no Comando (GovPar – Instituto Governos & Parcerias) e mostra a evolução semana a semana.

> **Fase atual: esqueleto.** O painel usa apenas dados de exemplo, não tem login e não deve ser publicado. A planilha real e a autenticação ainda não foram ligadas; o que falta está descrito abaixo.

## Como rodar

Requer Node.js 22 ou mais novo.

```bash
cd painel-elas
npm install
npm run dev            # modo público, em http://localhost:5173
npm run dev:interno    # modo interno
```

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm test` | Roda os testes das regras de cálculo, filtro e validação |
| `npm run lint` | Confere o código |
| `npm run build` | Gera a versão final em `dist/`, no modo definido em `VITE_MODO` |
| `npm run build:interno` | Gera a versão final no modo interno |
| `npm run preview` | Abre a versão gerada em `dist/` |

## Configuração

Copie `.env.example` para `.env.local` e ajuste. São duas variáveis:

| Variável | Valores | Padrão |
|---|---|---|
| `VITE_MODO` | `publico` ou `interno` | `publico` |
| `VITE_FONTE_DADOS` | `exemplo` ou `planilha` (ainda não implementada) | `exemplo` |

Toda variável com prefixo `VITE_` vai para o navegador. **Nunca coloque credencial em variável `VITE_`.**

## Os dois modos

O painel pode virar um site público ou uma ferramenta interna. Essa decisão segue em aberto, e o esqueleto atende às duas.

| | Público | Interno |
|---|---|---|
| Visão geral | sim | sim |
| Pendências (alterações e justificativas, evidências pendentes) | não | sim, em destaque logo depois da visão geral |
| Previsto x realizado | só metas liberadas, sem situação | todas as metas, com data máxima de execução, situação e link de evidências |
| Evolução semanal | só mentorias e formalizações | todos os indicadores |
| Login | não | restrito a `@govpar.org.br` (a implementar) |

Onde cada regra fica:

- **Quais seções aparecem em cada modo, e em que ordem na navegação:** `src/config/secoes.ts`.
- **Quais indicadores são públicos e quais vão para os cartões da visão geral:** `src/config/indicadores.ts`. Os nomes precisam bater com a coluna "indicador" da planilha (a comparação ignora acentos e maiúsculas).
- **Remoção dos campos sensíveis no modo público:** `src/lib/visibilidade.ts`.
- **Proteção de acesso:** `src/auth/ProtecaoDeRota.tsx` envolve o painel inteiro e consulta `src/auth/acesso.ts`.

## Estrutura

```
src/
├── config/        modo, seções por modo, listas de indicadores
├── dados/         tipos, interface FonteDeDados, fontes, validação, dados de exemplo
├── auth/          ponto único de proteção de acesso
├── lib/           cálculos, formatação e filtros (com testes)
├── hooks/         carregamento dos dados e execução selecionada na URL
├── componentes/   peças reutilizáveis (cabeçalho, cartão, barra, etiqueta, gráfico)
├── secoes/        as cinco seções do painel
└── estilos/       tema.css: cores e fontes da marca
```

## Como trocar a fonte de dados

As telas só conhecem a interface `FonteDeDados` (`src/dados/FonteDeDados.ts`):

```ts
interface FonteDeDados {
  readonly tipo: 'exemplo' | 'planilha'
  listarExecucoes(): Promise<Execucao[]>   // { nome, atualizadoEm }
  listarMetas(execucao: string): Promise<Meta[]>
  listarSemanal(execucao: string): Promise<RegistroSemanal[]>
}
```

Para trocar a origem:

1. Crie a implementação (a da planilha já tem o arquivo reservado: `src/dados/fontePlanilha.ts`).
2. Registre-a em `src/dados/fonte.ts`, o único lugar que escolhe a fonte.
3. Defina `VITE_FONTE_DADOS`.

Nenhuma tela precisa mudar. A faixa "Dados de exemplo" some sozinha quando a fonte deixa de ser a de exemplo.

Os dados de exemplo ficam em `src/dados/exemplo/` e são conferidos por `src/dados/validacao.ts`, que aponta a linha e o campo com problema. A mesma conferência deve ser usada na leitura da planilha.

## O que falta para ligar a planilha real

**Regra:** a planilha nunca é "publicada na web" nem lida direto do navegador. Quem lê é o servidor.

```
navegador  →  Netlify Function (/.netlify/functions/dados)  →  Google Sheets API
```

1. **Conta de serviço.** Em um projeto do Google Cloud, ative a Google Sheets API, crie uma conta de serviço e gere a chave JSON.
2. **Acesso mínimo.** Compartilhe a planilha com o e-mail da conta de serviço como **Leitor**. Use o escopo `spreadsheets.readonly`.
3. **Credencial no servidor.** Cadastre no painel da Netlify, sem prefixo `VITE_`: `GOOGLE_SERVICE_ACCOUNT_JSON` e `PLANILHA_ID`. A chave não entra no repositório.
4. **Função.** Crie `netlify/functions/dados.ts`, que:
   - lê as abas da planilha;
   - valida as linhas com `src/dados/validacao.ts`;
   - aplica `prepararParaModo` (`src/lib/visibilidade.ts`) **antes de responder**, para que no modo público os campos sensíveis não saiam do servidor;
   - no modo interno, confere o login antes de responder;
   - guarda o resultado em cache por alguns minutos, para não estourar a cota da API.
5. **Cliente.** Implemente `src/dados/fontePlanilha.ts` com `fetch` para a função e defina `VITE_FONTE_DADOS=planilha`.

Colunas esperadas, iguais aos tipos em `src/dados/tipos.ts`:

| Aba | Colunas |
|---|---|
| Metas | `execucao`, `etapa`, `indicador`, `previsto`, `realizado`, `unidade`, `situacao`, `dataLimite` (data máxima de execução, `AAAA-MM-DD`), `justificativa`, `anuencia`, `evidenciaUrl` |
| Semanal | `execucao`, `semana` (segunda-feira, `AAAA-MM-DD`), `indicador`, `valor` |

Valores aceitos em `situacao`: `alcancada`, `nao_alcancada`, `alterada`, `em_execucao`, `a_verificar`.

Pontos a decidir nessa etapa:

- **De onde vem o "Atualizado em".** Pode ser uma terceira aba com as execuções ou a data de modificação da planilha.
- **Um site ou dois.** O modo é fixado no build. Se os dois modos forem ao ar, o caminho mais simples é ter dois sites na Netlify, cada um com seu `VITE_MODO` e sua função.
- **Indicadores percentuais na série semanal.** Hoje o painel trata como percentual o indicador que tem "(%)" no nome.

## O que falta para o modo interno (autenticação)

Nada de autenticação foi implementado. Hoje `useAcesso` (`src/auth/acesso.ts`) libera sempre, e por isso o modo interno mostra o aviso "ainda sem login" na faixa do topo.

Para concluir:

1. **Escolher o provedor de login.** Como a equipe usa contas Google `@govpar.org.br`, o caminho natural é o login do Google restrito ao domínio. As opções de proteção da própria Netlify dependem do plano contratado; vale conferir recursos e custo antes de decidir.
2. **Implementar `useAcesso`.** Ele deve devolver `verificando`, `negado` ou `liberado`. A regra do domínio já existe e está testada: `emailPermitido`.
3. **Repetir a checagem no servidor.** A função que entrega os dados precisa validar o login e o domínio do e-mail a cada chamada. Esconder a tela no navegador não protege o dado.
4. **Remover o aviso** "ainda sem login" de `src/componentes/FaixaDeAviso.tsx`.

## Segurança e privacidade

- O painel mostra só números agregados; nenhum dado pessoal de cursista.
- Não há dado real nem credencial no repositório. Os previstos de Nova Iguaçu/RJ vêm do plano de trabalho; todo o restante dos dados de exemplo é fictício (ver `src/dados/exemplo/LEIA-ME.md`).
- O site pede para não ser indexado: `<meta name="robots">` em `index.html` e o cabeçalho `X-Robots-Tag` em `public/_headers`.
- Links de evidência só viram link clicável se forem `http(s)` (`src/lib/url.ts`).
- **Limite do esqueleto:** com os dados de exemplo, o filtro do modo público roda no navegador, e os arquivos de exemplo vão inteiros no pacote do site. Isso só é aceitável porque os dados são fictícios. Com dados reais, o filtro precisa rodar na função do servidor.

## Marca

- **Cores e fontes** ficam em `src/estilos/tema.css`, como variáveis de tema.
- **Fontes.** As oficiais são Nexa (títulos) e MADE Tommy (texto), ambas comerciais. Até a licença para web ser confirmada, o painel usa Montserrat e Outfit, hospedadas no próprio projeto. Para trocar: altere `--font-titulo` e `--font-texto` em `tema.css` e os dois imports de fonte em `src/main.tsx`.
- **Logo.** Os arquivos em `src/assets/marca/` e `public/favicon.svg` foram exportados do arquivo vetorial oficial (`LOGOS - GOVPAR.ai`), sem alteração de desenho ou proporção.
- **Situação das metas** aparece sempre com texto e ícone, nunca só com cor.

## Deploy (futuro)

**Protótipo com dados de exemplo (deploy manual).** Rode `npm run build` (ou `npm run build:interno`) e arraste a pasta `dist/` para a Netlify. Não precisa de variável de ambiente nem de repositório ligado.

**Deploy contínuo pelo repositório.** O `netlify.toml` já está pronto. Na Netlify, defina o diretório base como `painel-elas` e cadastre `VITE_MODO` e `VITE_FONTE_DADOS`.

O endereço da Netlify é aberto a quem tiver o link. Não publique com dados reais enquanto o modo interno estiver sem login.

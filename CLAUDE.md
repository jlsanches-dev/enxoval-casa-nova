# Enxoval da casa nova

App de lista de enxoval para quem está se mudando. A pessoa responde a 4 perguntas e recebe a lista com as quantidades calculadas para a casa dela.

- Repositório: https://github.com/jlsanches-dev/enxoval-casa-nova (público)
- Site: https://jlsanches-dev.github.io/enxoval-casa-nova/ (GitHub Pages, branch `main`, pasta raiz)

## Regras

- **Não renomear os ids dos itens** (`jogo-casal`, `t-banho`, `panelas`...). O que a pessoa marcou está salvo por id; se o id muda, a marcação se perde.
- **Não renomear a chave `enxoval` do localStorage**, pelo mesmo motivo.
- Não mudar o visual nem as funções sem pedido.
- O repositório é público: nada de senhas, chaves ou dados pessoais nos arquivos.
- Todo push na `main` atualiza o site no ar. Confirmar com o usuário antes de enviar.
- Textos em português do Brasil, simples e diretos.

## Como o código está organizado

Tudo fica no `index.html`: HTML, CSS e JavaScript puros, sem framework, sem build e sem dependências. O único recurso externo são as fontes Figtree e Gabarito, do Google Fonts.

Quatro abas: Lista, Cores, Casa e Gastos.

Nomes principais no JavaScript:

| Nome | O que é |
| --- | --- |
| `R` | Cômodos: quarto, banheiro, sala, cozinha, lavanderia |
| `C`, `K` | Cores avulsas e combinações prontas |
| `L` | Itens da lista: id, cômodo, nome, prioridade, quantidade, cor, dica |
| `DEF` | Configuração inicial |
| `G` | Contadores da casa, com mínimo e máximo |
| `W` | As 4 perguntas iniciais |
| `cfg`, `its` | Configuração da pessoa e o que ela mudou em cada item |
| `render()` | Redesenha a tela a partir de `cfg` e `its` |
| `sc()`, `si()` | Alteram a configuração e um item, e salvam |

- Quantidades são funções de `p` (moradores), `v` (visitas), `c` (camas de casal), `s` (camas de solteiro) e `b` (banheiros).
- Prioridade: 1 = antes de mudar, 2 = primeiro mês, 3 = pode esperar.
- `its` guarda só o que difere do padrão. Itens criados pela pessoa têm `novo: true`; itens tirados têm `del: true`.
- Texto digitado pela pessoa passa por `esc()` antes de entrar em `innerHTML`; cores passam por `hex()`.

## Onde os dados ficam

- No site: só no navegador da pessoa, em `localStorage`, chave `enxoval`, no formato `{cfg, its}`.
- O mesmo arquivo também roda como artifact no claude.ai. Lá existe `window.claude` e os dados vão para o banco do artifact. Não remover esse trecho sem pedido.
- As duas versões não compartilham dados.

## Testar antes de enviar

1. Abrir com o armazenamento vazio: as 4 perguntas aparecem.
2. Responder às 4 e conferir se a lista abre.
3. Marcar um item e recarregar: ele continua marcado e as perguntas não voltam.
4. Conferir as quatro abas, também em tela de celular (375 px).
5. Conferir se o console não mostra erros.

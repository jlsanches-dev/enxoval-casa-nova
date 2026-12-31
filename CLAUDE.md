# Enxoval da casa nova

App de lista de enxoval para quem está se mudando. A pessoa responde a 5 perguntas e recebe a lista com as quantidades calculadas para a casa dela.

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

O app fica no `index.html`: HTML, CSS e JavaScript puros, sem framework, sem build e sem dependências. Nada é carregado de fora: as fontes Figtree e Gabarito estão em `fontes/`, com as licenças.

- `compartilhar.png`: imagem que aparece quando o link é enviado (1200 × 630).
- `atualiza-csp.mjs`: **rodar `node atualiza-csp.mjs` depois de qualquer mudança no JavaScript.** A CSP só libera o script com o hash certo; sem isso o app não abre.

Seis abas: Lista, Comprar, Cores, Casa, Gastos e Imóvel.

Visual: tema único claro, off-white (`--bg`) com faixas pastel (`--sun`, `--verde`, `--pessego`) e texto escuro (`--ink`). Cores antigas continuam em `C` para não perder o nome das que já foram salvas.

Nomes principais no JavaScript:

| Nome | O que é |
| --- | --- |
| `R` | Cômodos: quarto, banheiro, sala, cozinha, lavanderia |
| `C`, `K` | Cores avulsas e combinações prontas |
| `L` | Itens da lista: id, cômodo, nome, prioridade, quantidade, cor, dica |
| `PN` | Ids do quadro Compre primeiro (primeira noite) |
| `MD` | Medidas da casa e itens que usam cada uma |
| `limpa()` | Valida tudo que vem do localStorage, de link ou de arquivo. **Campo novo salvo precisa entrar aqui, senão some ao recarregar** |
| `M` | Ids que aparecem no filtro Móveis e eletros |
| `DEF` | Configuração inicial |
| `G` | Contadores da casa, com mínimo e máximo |
| `D`, `Q`, `LO` | Aba Comprar: dicas, nome melhor para a busca e lojas |
| `anuncio()` | Lê preço, área e quartos do link ou do texto colado. O site não consegue abrir o anúncio (o navegador bloqueia) |
| `contas()` | Financiamento (SAC e Price), espaço por morador e comparação com aluguel |
| `W` | As 5 perguntas iniciais |
| `cfg`, `its` | Configuração da pessoa e o que ela mudou em cada item |
| `render()` | Redesenha a tela a partir de `cfg` e `its` |
| `sc()`, `si()` | Alteram a configuração e um item, e salvam |

- Quantidades são funções de `p` (moradores), `v` (visitas), `c` (camas de casal), `s` (camas de solteiro) e `b` (banheiros).
- A lista supõe que a pessoa começa do zero: móveis, eletros, enxoval e primeira compra.
- Prioridade: 1 = antes de mudar, 2 = primeiro mês, 3 = pode esperar.
- `its` guarda só o que difere do padrão. Itens criados pela pessoa têm `novo: true`; itens tirados têm `del: true`.
- `pedir: true` no item = está na lista de presentes: sai de "Falta comprar" e da aba Comprar, mas ainda conta em Gastos. Com `quem` preenchido, o presente está confirmado e sai do pedido e dos gastos.
- Os links das lojas são buscas, sem produto, preço ou comissão. A anotação da pessoa nunca vai para a busca.
- Texto digitado pela pessoa passa por `esc()` antes de entrar em `innerHTML`; cores passam por `hex()`.

## Onde os dados ficam

- No site: só no navegador da pessoa, em `localStorage`, chave `enxoval`, no formato `{cfg, its}`.
- O mesmo arquivo também roda como artifact no claude.ai. Lá existe `window.claude` e os dados vão para o banco do artifact. A CSP e as fontes locais são só da versão do GitHub. Não remover esse trecho sem pedido.
- `t` em `cfg` e em cada item é a hora da última mudança; serve para juntar duas listas.
- Enviar a lista: link com os dados compactados depois de `#l=` (não vai para o servidor). Não há sincronização automática.
- `cfg.casas` guarda os imóveis e `cfg.fin` o financiamento. **`fin` tem a renda e nunca vai no link**, só na cópia em arquivo.
- As duas versões não compartilham dados.

## Conta (login opcional)

- Entrar com Google pelo Supabase, sem biblioteca. **Desligado enquanto `SB` estiver vazio** no `index.html`. Só a chave pública (`sb_publishable_`) pode ficar no código; a `sb_secret_`, a senha do banco e o Client Secret do Google, nunca.
- `banco.sql`: a tabela `listas`, as regras de acesso (cada pessoa só a própria lista) e a função `apagar_conta`. Já foi rodado no projeto `enxoval`.
- `sinc()` baixa, junta com `junta()` e envia. A coluna `versao` evita que um aparelho apague a mudança do outro.
- **`fin` (renda e entrada) nunca vai para a conta.**
- `enxoval-conta` guarda a sessão e `enxoval-dono`, de quem é a lista deste aparelho.
- Depois de mudar `SB`, rodar `node atualiza-csp.mjs`: ele também libera o endereço do Supabase na CSP.

## Testar antes de enviar

1. Abrir com o armazenamento vazio: as 5 perguntas aparecem.
2. Responder às 5 e conferir se a lista abre.
3. Marcar um item e recarregar: ele continua marcado e as perguntas não voltam.
4. Conferir as seis abas, também em tela de celular (375 px).
5. Enviar a lista por link e juntar com outra.
6. Conferir se o console não mostra erros.

# Como entrar no Mural do RIDAB

O [Mural](https://riabr-dados.github.io/riab/mural/) mostra trabalhos feitos com os dados do RIDAB:
análises, estudos, visualizações. Qualquer pessoa pode propor o seu, por pull request.

## O que o RIDAB pede

1. **O trabalho está publicado num endereço seu.** O RIDAB não hospeda o texto. Um repositório
   com GitHub Pages resolve: cada estudo vira uma página, e o código e os dados ficam ao lado.
2. **Os dados vêm do RIDAB, e isso está dito.** Cite os datasets do catálogo que você usou. Se
   entrou algum dado de fora, diga de onde veio.
3. **Dá para reproduzir os números.** O ideal é um repositório com os scripts que vão do RIDAB
   até os dados de cada gráfico. Não é obrigatório, mas o cartão mostra o link quando existe.

## Passo a passo

1. Faça um fork de [riabr-dados/riab](https://github.com/riabr-dados/riab).
2. Acrescente um item ao fim de [`catalog/mural.yaml`](../catalog/mural.yaml), com o próximo `id`
   livre. Os campos estão descritos no topo do arquivo. Os `datasets` são os slugs de
   [`catalog/datasets.yaml`](../catalog/datasets.yaml).
3. Abra o pull request. O build do portal confere o item: campo faltando, `id` repetido ou dataset
   que não está no catálogo quebram o build, e o erro aparece no próprio pull request.
4. Depois do merge, o portal é republicado e o cartão entra no Mural.

Para conferir antes de abrir o pull request:

```
cd portal
npm ci
npm run build
```

## Exemplo

```yaml
  - id: "007"
    titulo: "Quanto as salas do interior faturam com filme brasileiro?"
    url: https://seu-usuario.github.io/salas-do-interior/
    autoria: Seu Nome
    data: Jan 2027
    tags: [Exibição, Interior]
    descricao: >
      Duas ou três frases sobre a pergunta e o que o trabalho mostra.
    datasets:
      - ancine-salas-exibicao-complexos
      - ancine-bilheteria-consolidada
    repositorio: https://github.com/seu-usuario/salas-do-interior
```

Um trabalho com vários estudos pode ter um item por estudo, todos com o mesmo
`serie: { nome, url }` apontando para a página que reúne a série.

Se o trabalho não deve ter link público, use `acesso: restrito` no lugar de `url`. O cartão aparece no Mural sem nenhum link, e quem assina manda o endereço a quem quiser ler.

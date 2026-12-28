# dLuz Protocol — Whitepaper v2.0 (enxuto e honesto)

> Aposentadoria de remoção de carbono verificável, por kg, na Base.
> Site: https://www.dluz.cc/ · Código: https://github.com/carloshenmes/dluz-protocol
> Contato do projeto: dluzprotocol@gmail.com
>
> **Estado em dezembro de 2026:** testnet (Base Sepolia), lastro hoje **zero**,
> nenhum carbono comprado ou aposentado ainda, auditoria externa pendente.
> Este documento substitui o whitepaper v1.0 (fevereiro de 2026), que
> descrevia DEX, farming, venda de token e uma tokenomics que não são mais
> o produto. Nenhum número aqui vale sem prova on-chain ou documento linkado.

## 1. Problema

O Brasil aprovou o SBCE (Lei 15.042/2024), o sistema regulado de comércio
de emissões: grandes emissoras passam a reportar e, na fase seguinte, a
reconciliar emissões com créditos. Ao mesmo tempo, não existe infraestrutura
brasileira simples para aposentar remoção de carbono verificável em frações
pequenas: crédito de qualidade é vendido em toneladas inteiras, caro e
burocrático. Pessoa física e pequeno negócio ficam de fora, e o mercado
on-chain de carbono segue sem distribuição em português no Brasil.

## 2. Solução

O dLuz aposenta remoção de carbono verificável **por quilograma**, na rede
Base, com prova pública on-chain.

- **Lastro interino: CHAR** (Toucan, biochar certificado Puro.earth, já na
  Base), comprado no mercado e depositado 1:1 na CarbonBridge.
  1 dCARBON = 1 t de remoção lastreada, fracionável por kg.
- **Preço de serviço planejado:** US$ 0,30/kg, contra custo de lastro de
  aproximadamente US$ 0,20/kg. É margem de serviço, não promessa de retorno
  a ninguém.
- **Aposentadoria de verdade:** aposentar não é apenas travar CHAR na
  bridge. O desenho corrigido queima o dCARBON e aposenta o CHAR
  correspondente pela **função oficial de aposentadoria da Toucan/Puro**,
  com registro público ligando kg, beneficiário e o hash da aposentadoria
  oficial. A função exata e o tratamento de frações serão confirmados na
  ABI oficial do contrato CHAR e validados no piloto **antes** de qualquer
  claim público.
- **Destino declarado:** crédito brasileiro (Amazônia/REDD+/biochar
  nacional) e ponte para o SBCE/CRVE quando regulação, metodologia e
  parcerias permitirem. Hoje não há parceiro de crédito brasileiro nem
  área protegida — o site declara 0 ha, sem maquiagem.

## 3. Escopo enxuto

O produto é uma coisa só: aposentar remoção verificável por kg com lastro
real. Tudo que prometia rendimento sem receita saiu do caminho:

- **No caminho mainnet:** apenas `DCarbonToken` + `CarbonBridge`, com
  owner em multisig Safe e MINTER do deployer revogado e publicado.
- **Aposentados como legado documentado** (`contracts/legacy/`): DEX
  própria, yield farming, venda de token (DLuzSale) e DEnergyToken.
  Não são o produto, não devem ser usados nem promovidos.
- **DLUZ (token de governança): adiado.** Não há venda, pré-venda, pool de
  liquidez nem promessa de retorno. As distribuições desenhadas em versões
  antigas do código/whitepaper (percentuais para time, marketing, treasury
  etc.) **não foram executadas** e não constituem oferta nem compromisso.
  Se um dia houver token, ele será redesenhado com utilidade real,
  supply travado, multisig, auditoria e parecer jurídico — e a alocação,
  incluindo eventual percentual de time com vesting, será publicada antes,
  não depois.

## 4. Estado e prova

- Código aberto neste repositório; **94 testes automatizados verdes**,
  incluindo correções de resgate/contabilidade da bridge e do vesting.
- Site honesto no ar: lastro zero declarado, testnet, auditoria externa
  pendente assumida.
- Piloto mainnet desenhado e barato: comprar ~0,1 t de CHAR (~US$ 25) para
  provar o mecanismo de ponta a ponta, com hashes públicos. Nada é
  comprado sem decisão explícita do builder.
- Builder solo brasileiro (HENMES), com canal próprio de distribuição em
  português.

## 5. Riscos e limites (sem letra miúda escondida)

- **Lastro interino pequeno e ilíquido:** o CHAR tem volume baixo e
  liquidez fina; serve como prova do piloto, não como estoque escalável
  nem aposta de valorização.
- **Sem auditoria externa ainda:** prevista após o piloto, com escopo
  mínimo congelado. Não deposite valor relevante antes dela.
- **Jurídico em aberto:** enquadramento de venda de serviço de
  compensação, claims ambientais e eventual token exigem opinião jurídica
  brasileira antes de vender para empresas ou ao público.
- **SBCE é destino, não presente:** prazos e metodologias do sistema
  regulado podem mudar; nenhum crédito vendido hoje é CRVE nem crédito
  regulado.
- **Concentração inicial:** em testnet, as chaves são do builder. No
  piloto mainnet, admin vai para multisig e o minter do deployer é
  revogado publicamente — sem isso, o piloto não abre.

## 6. Roadmap por marcos

1. **M1 — Piloto:** multisig Safe, CHAR depositado 1:1, painel público de
   lastro, aposentadoria oficial Toucan/Puro validada em pequena escala.
2. **M2 — Uso real:** aposentadorias por kg com relatório on-chain
   (carteiras, kg, hashes oficiais); opinião jurídica curta.
3. **M3 — Confiança:** auditoria externa publicada; escala só depois dela;
   mapa de parceiros de crédito brasileiro rumo ao SBCE.

## 7. Aviso

Este documento é técnico e informativo. Não é oferta de investimento,
não promete retorno, valorização ou liquidez, e não substitui parecer
jurídico, contábil ou ambiental. Tokens mencionados são instrumentos do
mecanismo descrito; dCARBON representa o lastro depositado e sua
aposentadoria, não participação societária nem direito a lucro.

# Integração do CHAR como lastro interino

## Decisão

- **BCT aposentado:** o BCT foi retirado como lastro (BCT retired). Referências da decisão: preço de aproximadamente US$ 0,00099 (~US$0.00099), capitalização de mercado de aproximadamente US$ 17 mil (~US$17k mcap), volume zero, rede Polygon e o mecanismo banido pela Verra em 2022 (Verra banned mechanism 2022).
- **CHAR como lastro interino:** o CHAR (Toucan biochar, na Base) substitui o BCT como lastro interino (interim backing).
- **Destino:** o destino de longo prazo continua sendo o crédito brasileiro / CRVE (Brazilian credit/CRVE destination). O CHAR é uma etapa interina, não o destino final.

## CHAR na Base

- **Rede:** Base.
- **Contrato:** `0x20b048fa035d5763685d695e66adf62c5d9f5055`
- **Preço de referência:** aproximadamente US$ 200 por tonelada (~US$200/t).
- **Liquidez:** liquidez fina (thin liquidity), com aproximadamente US$ 29 mil no pool principal (~US$29k main pool). Por isso, o piloto deve ser premium/fracionário, em quilogramas (kg), e não orientado a volume.

## Etapas de integração

1. A `CarbonBridge` já é genérica por meio de `acceptedTokens`; nenhuma lógica nova de bridge é necessária para aceitar o CHAR.
2. No deploy em mainnet, o `MANAGER` chama `addToken(CHAR)` para aceitar o CHAR. Nunca adicionar o BCT (never add BCT).
3. Depositar CHAR emite (mint) dCARBON na proporção 1:1: deposit CHAR -> mint dCARBON 1:1, em que 1 token = 1 tCO2 de remoção (1 token = 1 tCO2 removal).
4. O saque (withdraw) é aberto a qualquer holder, conforme o PR #1 (withdraw open to any holder).
5. A aposentadoria (retire) queima o dCARBON e o CHAR permanece travado (retire burns dCARBON and CHAR stays locked).

## Checklist pré-mainnet

Antes de qualquer deploy em mainnet, concluir:

- [ ] Testes da bridge e do vesting (tests for bridge/vesting).
- [ ] Multisig Safe como owner/admin (multisig Safe owner/admin).
- [ ] Revogar o `MINTER_ROLE` do deployer no `DCarbonToken` (revoke deployer MINTER_ROLE on DCarbonToken).
- [ ] Auditoria externa (external audit).
- [ ] Parecer jurídico sobre CVM/token e alegações de carbono (legal opinion: CVM/token + carbon claims).

## Dimensionamento do piloto

Placeholder a ser decidido pelo owner (pilot sizing placeholder to be decided by owner):

- Pequena quantidade de CHAR (small CHAR amount): _a definir pelo owner_.
- Vendas fracionárias em kg (fractional kg sales).
- Métrica de validação: aposentadoria/retirement (retirement validation metric).

## Limites de comunicação

- Sem promessas de retorno (no return promises).
- Números públicos somente com prova on-chain (numbers public only with on-chain proof).

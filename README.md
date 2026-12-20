# dLuz Protocol

Protocolo em construção, na Base, para aposentar remoção de carbono verificável **por kg**, com prova on-chain. Site: https://www.dluz.cc

## Estado atual (honesto)

- **Testnet apenas** (Base Sepolia). Não há mainnet, não deposite valor relevante.
- **Lastro hoje: zero.** Nenhum carbono foi comprado ou aposentado ainda; os números do site são 0/0/94/Testnet (94 testes automatizados verdes).
- **Lastro interino planejado: CHAR** (Toucan, biochar/Puro.earth) 1:1 no piloto. O BCT foi aposentado como lastro; o painel atual usa token de teste (MockBCT).
- **Aposentados:** DEX, Yield Farming, venda de token (DLuzSale) e DEnergyToken. Não são mais o produto; sem promessa de retorno, preço ou rendimento.
- **Auditoria externa: ainda não realizada**, prevista após o piloto. Código aberto neste repositório.

## Como deve funcionar (piloto)

1. Parceiro de biochar emite CHAR (Toucan/Puro.earth); o piloto compra CHAR como lastro interino 1:1.
2. CHAR fica travado no CarbonBridge e dCARBON é emitido 1:1.
3. Aposentadoria por kg queima dCARBON e registra a prova on-chain (CarbonRegistry/RetirementVault).

Hoje nada disso tem lastro real: é testnet com token de teste.

## Contratos (Base Sepolia, fonte: deployments/baseSepolia.json)

### Ativos / testnet

| Contrato | Endereço | Explorer |
|---|---|---|
| DLuzToken | `0xF4FEECc50A0D3b81931AC8A1638fa419C0217Dd3` | [BaseScan](https://sepolia.basescan.org/address/0xF4FEECc50A0D3b81931AC8A1638fa419C0217Dd3) |
| DCarbonToken | `0x1fA05a3c388066069A500157B9B43b287deA973f` | [BaseScan](https://sepolia.basescan.org/address/0x1fA05a3c388066069A500157B9B43b287deA973f) |
| CarbonBridge | `0xA31Ecd8968AE3fa35969918c5e0F89D1d76c4c78` | [BaseScan](https://sepolia.basescan.org/address/0xA31Ecd8968AE3fa35969918c5e0F89D1d76c4c78) |
| CarbonRegistry | `0x9dbCfA6FF1357C4Af642464bBe2FeBf17aCcD1bc` | [BaseScan](https://sepolia.basescan.org/address/0x9dbCfA6FF1357C4Af642464bBe2FeBf17aCcD1bc) |
| TeamVesting | `0x24E7A346e396d9D783dBaf306eDa3579696CA525` | [BaseScan](https://sepolia.basescan.org/address/0x24E7A346e396d9D783dBaf306eDa3579696CA525) |
| MockBCT | `0x00Da85D253E8cD86435dEe081B0FD318e645667a` | [BaseScan](https://sepolia.basescan.org/address/0x00Da85D253E8cD86435dEe081B0FD318e645667a) |

MockBCT é token de teste da testnet, não é lastro. RetirementVault existe no código e ainda não consta do deployment.

### Aposentados (não usar)

| Contrato | Endereço | Explorer |
|---|---|---|
| DLuzDEX | `0x576a60085100D2d2Ec612B28E6cCAF63E7CCa277` | [BaseScan](https://sepolia.basescan.org/address/0x576a60085100D2d2Ec612B28E6cCAF63E7CCa277) |
| DLuzFarming | `0x507c91A294938397c2dFA071163e7d8dc4B72815` | [BaseScan](https://sepolia.basescan.org/address/0x507c91A294938397c2dFA071163e7d8dc4B72815) |
| DLuzSale | `0xBC3D26485f76d3a4BE14a4dfE7840c4afa62184a` | [BaseScan](https://sepolia.basescan.org/address/0xBC3D26485f76d3a4BE14a4dfE7840c4afa62184a) |
| DEnergyToken | `0x6519F9b10C598652945c7b4cAc113251cf108b92` | [BaseScan](https://sepolia.basescan.org/address/0x6519F9b10C598652945c7b4cAc113251cf108b92) |

## Desenvolvimento

```bash
npm install
npx hardhat compile
npx hardhat test
cd frontend && npm install && npm run dev
```

Estrutura: contracts/ (Solidity/Hardhat), frontend/ (Next.js), deployments/, scripts/, test/, subgraph/, docs/.

---

## English summary

dLuz is under construction on Base to retire verifiable carbon removal by the kg, with on-chain proof. Today it is **testnet only** (Base Sepolia), **backing is zero**, and the planned interim backing for the pilot is CHAR (Toucan, biochar/Puro.earth) 1:1. BCT is retired as backing; the current panel uses a test token. DEX, Yield Farming, token sale (DLuzSale) and DEnergyToken are retired — no promise of returns. No external audit yet (planned after the pilot). Contract addresses above come from deployments/baseSepolia.json.

# Infraestrutura do site de documentação (Bicep)

`main.bicep` descreve, como código, a storage do Azure que serve `docs.delbicos.com.br`. Ele foi escrito a partir da configuração real do resource group `rg-delbicos` em 01/12/2026. O diagrama `ambientes.svg`, nesta mesma pasta, mostra todos os ambientes do DelBicos.

| Storage | Endereço | Para quê |
| --- | --- | --- |
| `stdelbicosdocs` | `docs.delbicos.com.br` | Site de documentação (branch `main` deste repositório) |

A API e os bancos ficam no `infra/` do repositório do backend, e as storages do app, no do frontend.

## O que fica de fora, de propósito

- **O "site estático"** (servir `index.html` e `404.html`) não é uma propriedade do Bicep. Ele é ligado por `enable-static-website.sh`, com a CLI.
- **Os arquivos do site:** eles são publicados pelo workflow `deploy-docs-site.yml`.
- **O DNS:** os registros `docs` e `asverify.docs` ficam na Cloudflare.

## Como conferir e aplicar

No Azure Cloud Shell, na pasta do repositório:

```bash
az deployment group what-if -g rg-delbicos -f infra/main.bicep   # só mostra o que mudaria
az deployment group create -g rg-delbicos -f infra/main.bicep    # aplica
bash infra/enable-static-website.sh
```

Em 01/12/2026 o what-if mostrou só `customDomain.useSubDomainName`, que o Azure usa apenas ao ligar o domínio e não devolve na leitura.

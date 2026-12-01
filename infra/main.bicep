// Infraestrutura do site de documentação (docs.delbicos.com.br) no Azure.
//
// Uma storage com "site estático", no resource group rg-delbicos. O site
// estático em si é ligado por enable-static-website.sh, porque essa opção não
// existe no Bicep. Como usar: infra/README.md.

targetScope = 'resourceGroup'

@description('Região da storage. A assinatura de estudante permite Chile Central.')
param location string = 'chilecentral'

resource docs 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: 'stdelbicosdocs'
  location: location
  kind: 'StorageV2'
  sku: {
    name: 'Standard_LRS'
  }
  properties: {
    accessTier: 'Hot'
    supportsHttpsTrafficOnly: true
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
    // Domínio próprio, provado pelo registro asverify.docs na Cloudflare.
    customDomain: {
      name: 'docs.delbicos.com.br'
      useSubDomainName: true
    }
  }
}

output webEndpoint string = docs.properties.primaryEndpoints.web

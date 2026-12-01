#!/usr/bin/env bash
# Liga o "site estático" na storage da documentação. O Bicep não tem essa
# opção: ela é uma configuração do serviço de blobs, feita pela CLI.
# Uso (Azure Cloud Shell): bash infra/enable-static-website.sh
set -euo pipefail

RG="${RG:-rg-delbicos}"
ACCOUNT=stdelbicosdocs

az storage blob service-properties update \
  --account-name "$ACCOUNT" --auth-mode key \
  --account-key "$(az storage account keys list -g "$RG" -n "$ACCOUNT" --query '[0].value' -o tsv)" \
  --static-website --index-document index.html --404-document 404.html -o none
echo "Site estático ligado em $ACCOUNT"

#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
spec="$(realpath "${1:-../../product/openapi.yaml}")"
version="$(sed -n 's/^  version: //p' "$spec" | head -1)"

# The generator never deletes, so models dropped from the spec would linger.
xargs rm -f < .openapi-generator/FILES

docker run --rm -u "$(id -u):$(id -g)" \
  -v "$PWD/openapi-templates:/templates:ro" -v "$PWD:/out" -v "$spec:/openapi.yaml:ro" \
  openapitools/openapi-generator-cli:v7.17.0 generate \
  -i /openapi.yaml -g typescript-fetch -o /out -t /templates \
  --additional-properties="npmName=gaffer,npmVersion=$version,modelPropertyNaming=original,paramNaming=original,importFileExtension=.js"

npm pkg set version="$version"
npm run build

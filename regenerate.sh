#!/usr/bin/env bash
set -euo pipefail

version="${1:?usage: ./regenerate.sh <api-version> [spec-file]}"
spec="${2:+$(realpath "$2")}"
cd "$(dirname "$0")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
if [ -z "$spec" ]; then
  spec="$tmp/openapi.yaml"
  curl -fsSL "https://docs.gaffer.team/api/$version/openapi.yaml" -o "$spec"
fi

# The generator never deletes, so models dropped from the spec would linger.
xargs rm -f < .openapi-generator/FILES

docker run --rm -u "$(id -u):$(id -g)" \
  -v "$PWD/openapi-templates:/templates:ro" -v "$PWD:/out" -v "$spec:/openapi.yaml:ro" \
  openapitools/openapi-generator-cli:v7.17.0 generate \
  -i /openapi.yaml -g typescript-fetch -o /out -t /templates \
  --additional-properties="npmName=gaffer,npmVersion=$version,modelPropertyNaming=original,paramNaming=original,importFileExtension=.js"

npm pkg set version="$version"
npm run build

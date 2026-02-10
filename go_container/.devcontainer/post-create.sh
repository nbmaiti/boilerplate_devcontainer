#!/bin/bash
set -e

# Unset empty proxy variables
for var in HTTP_PROXY HTTPS_PROXY NO_PROXY http_proxy https_proxy no_proxy; do
  v="${!var}"
  if [ -z "$v" ]; then unset $var; fi
done

# Strip trailing slash or backslash from proxy URLs
strip_trailing_slash() {
  local url="$1"
  echo "$url" | sed 's%[\\/]*$%%'
}

if [ -n "$HTTP_PROXY" ] || [ -n "$http_proxy" ] || [ -n "$HTTPS_PROXY" ] || [ -n "$https_proxy" ]; then
  echo "Configuring apt to use proxy..."
  sudo mkdir -p /etc/apt/apt.conf.d
  apt_http_proxy="$(strip_trailing_slash "${HTTP_PROXY:-${http_proxy:-}}")"
  apt_https_proxy="$(strip_trailing_slash "${HTTPS_PROXY:-${https_proxy:-}}")"
  sudo tee /etc/apt/apt.conf.d/99proxy > /dev/null <<EOF
Acquire::http::Proxy "$apt_http_proxy";
Acquire::https::Proxy "$apt_https_proxy";
EOF
fi

# Base tools + docker CLI for docker-outside-of-docker
sudo apt-get update


printf "\033[38;3;45m$ go install github.com/go-delve/delve/cmd/dlv@latest\n" && go install github.com/go-delve/delve/cmd/dlv@latest && printf "\033[0m"
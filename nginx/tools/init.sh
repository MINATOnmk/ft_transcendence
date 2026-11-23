#!/bin/sh
if [ ! -f /etc/nginx/ssl/ft_transcendence.crt ]; then
  mkdir -p /etc/nginx/ssl
  openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
    -keyout /etc/nginx/ssl/ft_transcendence.key \
    -out /etc/nginx/ssl/ft_transcendence.crt \
    -subj "/CN=localhost"
fi
exec nginx -g 'daemon off;'
#!/bin/sh
set -e

: "${PORT:=10000}"

# Render injects PORT; default to 10000 locally
echo "Using PORT=$PORT"

# Make nginx read the env PORT (substitute into config)
envsubst '${PORT}' < /etc/nginx/nginx.conf > /etc/nginx/nginx.conf.render
mv /etc/nginx/nginx.conf.render /etc/nginx/nginx.conf

# Start Next.js on localhost only
node ./node_modules/next/dist/bin/next start -p 3001 -H 127.0.0.1 &

# Start nginx in foreground
nginx -g 'daemon off;'

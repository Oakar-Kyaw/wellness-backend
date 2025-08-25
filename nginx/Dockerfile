FROM nginx:alpine

# Copy template
COPY nginx.conf.template /etc/nginx/nginx.conf.template

EXPOSE 80

# Replace $SERVER_NAME at startup
CMD envsubst '$SERVER_NAME' < /etc/nginx/nginx.conf.template > /etc/nginx/nginx.conf && nginx -g 'daemon off;'

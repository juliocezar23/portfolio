# Container só do portfólio: nginx sem root, arquivos do site copiados para dentro da imagem.
FROM nginxinc/nginx-unprivileged:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --chown=nginx:nginx site/ /usr/share/nginx/html/
EXPOSE 8080

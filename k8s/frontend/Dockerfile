# FROM nginx:alpine
# COPY index.html /usr/share/nginx/html/index.html
# COPY nginx.conf /etc/nginx/conf.d/default.conf

FROM nginx:alpine

# Remove default site config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Remove default html
RUN rm -rf /usr/share/nginx/html/*

# Copy frontend files
COPY index.html /usr/share/nginx/html/

EXPOSE 80


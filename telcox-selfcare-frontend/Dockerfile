FROM node:20 AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# Ruta del backend
ARG API_BASE_URL=http://localhost:5000
ENV API_BASE_URL=${API_BASE_URL}

RUN npm run build -- --configuration production



FROM nginx:alpine

ARG API_BASE_URL=http://localhost:5000
ENV API_BASE_URL=${API_BASE_URL}

WORKDIR /usr/share/nginx/html

COPY --from=build /app/dist/telcox-selfcare-frontend ./


RUN if [ -d ./browser ]; then mv ./browser/* ./ && rm -rf ./browser; fi

RUN apk add --no-cache gettext


RUN if [ -f env.template.js ]; then envsubst '${API_BASE_URL}' < env.template.js > env.js; else printf "(function (window) { window.__env = window.__env || {}; window.__env.API_BASE_URL = '%s'; })(this);" "$API_BASE_URL" > env.js; fi

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

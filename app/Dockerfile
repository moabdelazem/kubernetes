FROM node:22-alpine AS deps
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
USER node
COPY --chown=node:node . .
EXPOSE 3000
ENTRYPOINT [ "node", "src/index.js" ]
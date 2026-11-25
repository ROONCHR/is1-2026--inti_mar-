FROM node:22.22.3-alpine3.22
ENV NODE_ENV=production
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY src ./src
COPY db ./db
ARG COMMIT_SHA=desconocido
LABEL org.opencontainers.image.source="https://github.com/ROONCHR/is1-2026--inti_mar-" \
      org.opencontainers.image.revision="${COMMIT_SHA}" \
      org.opencontainers.image.title="intimar-api"
USER node
EXPOSE 8080
CMD ["node", "src/app.js"]

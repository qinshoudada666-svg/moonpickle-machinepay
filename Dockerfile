FROM node:24-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
ENV HOST=0.0.0.0
ENV PORT=7860
EXPOSE 7860
CMD ["node", "src/server.mjs"]

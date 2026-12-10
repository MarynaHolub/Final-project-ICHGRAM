
FROM node:24-alpine

WORKDIR /app

RUN mkdir -p logs

COPY package*.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]

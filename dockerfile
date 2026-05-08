FROM node:20-alpine AS frontend_builder

WORKDIR /app

COPY ./client/package*.json /app

RUN npm install

COPY ./client /app

RUN npm run build


FROM node:20-alpine

WORKDIR /app

COPY ./server/package*.json /app

RUN npm install

COPY ./server /app

COPY --from=frontend_builder /app/dist /app/public

CMD ["node", "server.js"]


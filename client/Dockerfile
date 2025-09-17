FROM node:20-alpine AS BUILDER

WORKDIR /app/frontend

COPY package*.json ./

RUN npm run build

COPY . ./

FROM node:20-alpine AS runner
WORKDIR /app

COPY --from=builder /app/client ./

EXPOSE 3000

CMD ["npm", "start"]
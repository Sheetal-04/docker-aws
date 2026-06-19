FROM node:20-alpine as frontend_builder
COPY ./Frontend /app
WORKDIR /app
RUN npm install
RUN npm run build

#Buidling the backend
FROM node:20-alpine as backend_builder
COPY ./Backend /app
WORKDIR /app
RUN npm install
COPY --from=frontend_builder /app/dist /app/public
CMD ["node", "server.js"]
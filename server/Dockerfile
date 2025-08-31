
# Dockerfile for the node server application

FROM node:20.19.3
RUN npm install -g nodemon

WORKDIR /app

COPY  . .

RUN npm install

EXPOSE 5000

CMD ["npm", "start"]




FROM node:16.20.2

WORKDIR /backend

COPY package.json ./

RUN npm install

RUN npm install -g serve

COPY . .

EXPOSE 5001

CMD ["npm", "run", "dev"]

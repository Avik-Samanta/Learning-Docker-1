FROM oven/bun:1

WORKDIR /app

COPY ./package.json ./
COPY ./bun.lock* ./

RUN bun install

COPY prisma ./prisma/
COPY ./prisma.config.ts ./

COPY . .

ENV DATABASE_URL=postgresql://postgres:mysecretpassword@postgres:5432/postgres

RUN bunx --bun prisma generate

EXPOSE 3000

CMD [ "bun", "run", "dev:docker" ]

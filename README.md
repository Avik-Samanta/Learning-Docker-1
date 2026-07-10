## Manual Installation
  - Insatall Bun (`npm install -g bun`)
  - Clone the repo (`git clone git@github.com:Avik-Samanta/Learning-Docker-1.git`)
  - Install all dependecies (`bun install`)
  - Start DB locally (postgres)
    - Using Docker (`docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=mysecretpassword postgres`)
    - Go to neon.tech and get a db url
  - Crate .env file and paste the db string (DATABASE_URL = "postgresql://postgres:mysecretpassword@localhost:5432/postgres")
  - Migrate prisma (`bunx --bun prisma migrate dev`)
  - Generate prisma client (`bunx --bun prisma generate`)
  - Start the project (`bun run index.ts`)

## Docker Installation
  - Install Docker
  - Create a docker network (`docker network create my_custom_network`)
  - Start postgres (`docker run -d --network my_custom_network --name postgres -e POSTGRES_PASSWORD=mysecretpassword -p 5432:5432 postgres`)
  - Build the image (`docker build -t docker-practice .`)
  - Run the image (`docker run -d --name bakcend --network my_custom_network -p 3000:3000 docker-practice`)

## Docker Compose Installation
  - Install Docker, Docker Compose
  - Run docker compose (`docker compose up`)

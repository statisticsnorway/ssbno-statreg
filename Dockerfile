# Use the official pnpm image (Debian-based). We can not use distroless because Prisma commands
# depend on having a shell, as well as other OS functions available.
# The application and migration Job share this image.
# Pnpm version 11.22: https://github.com/pnpm/pnpm/pkgs/container/pnpm/versions?filters%5Bversion_type%5D=tagged
FROM ghcr.io/pnpm/pnpm@sha256:c1e1c5314d3d41c540c138073b33094f482ebbff3e8b6f80e3ad62157664377c

RUN pnpm runtime set node 24 -g

RUN apt-get update -y && apt-get install -y openssl

# Set the working directory
WORKDIR /app

ENV CI=true

# Copy the application source code
COPY . .

# Install all dependencies (including devDependencies for the build)
RUN pnpm install --frozen-lockfile --ignore-scripts

# Set temporary placeholder database URL for building
ENV PGURL=postgresql://placeholder@localhost:5432/statreg_db

# Generate the Prisma client libraries
RUN pnpm run generate

# Build the application
RUN pnpm run build

# Prune devDependencies to keep only production dependencies
RUN pnpm prune --prod

# Expose the ports your application will use
EXPOSE 9000
EXPOSE 8080

# Command to start the application

RUN chmod +x backend/entrypoint.sh

ENTRYPOINT [ "backend/entrypoint.sh" ]
CMD [ "pnpm", "run", "start" ]
# Dev image for trying out Laravel on Rust (beta).
# Docs: https://laravel.com/rust/docs/installation
FROM rust:1-trixie

# Node.js LTS (frontend / Vite Plus) + git + common build deps
RUN apt-get update \
 && apt-get install -y --no-install-recommends ca-certificates curl git xz-utils pkg-config libssl-dev postgresql-client \
 && curl -fsSL https://deb.nodesource.com/setup_lts.x | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

RUN rustup component add clippy rustfmt

# Laravel CLI (installs to ~/.laravel/bin)
ENV LARAVEL_CLI_NO_MODIFY_PATH=1
RUN curl -fsSL https://laravel.com/install.sh | sh
ENV PATH="/root/.laravel/bin:${PATH}"

# Containers must listen on all interfaces
ENV SERVER_HOST=0.0.0.0 \
    SERVER_PORT=8000

WORKDIR /workspace
CMD ["sleep", "infinity"]

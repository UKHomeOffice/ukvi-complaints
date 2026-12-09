FROM quay.io/ukhomeofficedigital/hof-nodejs:24.22.3_5-alpine@sha256:1bae6ccb2ff61d4fccb5f5d4e32262ba04b5ed594d0f450eab5f58e329e14ebf

USER root

# Update Alpine packages with latest security and bug fixes
RUN apk upgrade --no-cache

# Setup nodejs group & nodejs user
RUN addgroup --system nodejs --gid 998 && \
    adduser --system nodejs --uid 999 --home /app/ && \
    chown -R 999:998 /app/

USER 999

WORKDIR /app

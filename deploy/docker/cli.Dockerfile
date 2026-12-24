# The `michaelmail` CLI as an image, for CI jobs and anywhere installing a binary
# is more trouble than pulling one:
#
#   docker run --rm -e MICHAELMAIL_TOKEN michaelmail.invalid/michaelmail/cli campaign list
#
# Distroless-style: the CLI is a static binary that talks to one HTTPS API, so
# the runtime needs certificates, timezone data and nothing else.
FROM --platform=$BUILDPLATFORM golang:1.26-alpine AS builder

ARG TARGETOS
ARG TARGETARCH
ARG VERSION=""
ARG COMMIT=""
ARG BUILT_AT=""

WORKDIR /app
COPY go.mod go.sum ./
RUN --mount=type=cache,id=gomod,target=/go/pkg/mod go mod download

COPY . .
RUN --mount=type=cache,id=gomod,target=/go/pkg/mod \
    --mount=type=cache,id=gobuild,target=/root/.cache/go-build \
    CGO_ENABLED=0 GOOS=$TARGETOS GOARCH=$TARGETARCH go build \
      -ldflags="-s -w \
        -X michaelmail/internal/version.Version=$VERSION \
        -X michaelmail/internal/version.Commit=$COMMIT \
        -X michaelmail/internal/version.BuiltAt=$BUILT_AT" \
      -o /out/michaelmail ./cmd/cli

FROM alpine:3.23
# VERSION keys the build cache, so every release re-runs this against Alpine's current packages.
ARG VERSION
RUN apk upgrade --no-cache

RUN apk add --no-cache ca-certificates tzdata && adduser -D -u 1000 michaelmail

COPY --from=builder /out/michaelmail /usr/local/bin/michaelmail

# A container has no browser, so `michaelmail auth login` cannot finish here.
# MICHAELMAIL_TOKEN is the documented way in, and the config directory is a volume
# mount point for anyone who would rather bring their hosts.yml.
ENV MICHAELMAIL_CONFIG_DIR=/home/michaelmail/.config/michaelmail \
    MICHAELMAIL_NO_UPDATE_CHECK=1

USER michaelmail
WORKDIR /home/michaelmail

ENTRYPOINT ["michaelmail"]
CMD ["--help"]

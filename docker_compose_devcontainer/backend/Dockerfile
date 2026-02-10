# Build stage
FROM golang:1.21-alpine AS builder

ARG http_proxy
ARG https_proxy
ARG no_proxy
ENV http_proxy=$http_proxy
ENV https_proxy=$https_proxy
ENV no_proxy=$no_proxy

WORKDIR /app
COPY go.mod ./
# If there was a go.sum, we'd copy it too. Since we're creating this from scratch, we might need to verify connection.
# But for now, we'll try to run go mod tidy inside the container or just build.
# To make it robust, we can run 'go mod tidy' if we had internet, but usually go get works on build.
# We'll just copy source and build.

COPY . .
# Download dependencies
RUN go get -d -v ./...
RUN go build -o backend main.go

# Run stage
FROM alpine:latest
WORKDIR /root/
COPY --from=builder /app/backend .
EXPOSE 8181
CMD ["./backend"]

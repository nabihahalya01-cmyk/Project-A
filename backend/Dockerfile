FROM golang:1.26

WORKDIR /backend

COPY go.mod go.sum ./
RUN go mod download

COPY . .

EXPOSE 8088

CMD ["go", "run", "main.go"]
SHELL := /usr/bin/env bash

.PHONY: install dev lint test build-backend verify

install:
	corepack enable
	yarn install

dev:
	yarn start

lint:
	yarn prettier:check
	CI=1 yarn lint:all

test:
	CI=1 yarn test --watch=false

build-backend:
	yarn build:backend

verify:
	bash ./scripts/verify.sh

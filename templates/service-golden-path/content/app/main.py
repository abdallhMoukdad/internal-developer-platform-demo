import os

from fastapi import FastAPI


app = FastAPI(title="${{ values.name }}")


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/readyz")
def readyz() -> dict[str, str]:
    return {"status": "ready"}


@app.get("/version")
def version() -> dict[str, str]:
    return {
        "service": "${{ values.name }}",
        "version": os.getenv("APP_VERSION", "dev"),
    }

import os

from fastapi import FastAPI


app = FastAPI(title="employee-ops-api")


@app.get("/healthz")
def healthz() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/readyz")
def readyz() -> dict[str, str]:
    return {"status": "ready"}


@app.get("/version")
def version() -> dict[str, str]:
    return {
        "service": "employee-ops-api",
        "version": os.getenv("APP_VERSION", "dev"),
    }

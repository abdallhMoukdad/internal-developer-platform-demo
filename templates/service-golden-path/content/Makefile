PYTHON ?= python3

.PHONY: install test run

install:
	$(PYTHON) -m pip install -r requirements.txt -r requirements-dev.txt

test:
	PYTHONPATH=. $(PYTHON) -m pytest

run:
	$(PYTHON) -m uvicorn app.main:app --reload --port ${{ values.port }}

# Simple Makefile for building and serving the static site

DIST := dist
CSS := assets/css/main.css
JS := assets/js/main.js
HTML := index.html
IMG_DIR := assets/img

.PHONY: all build clean serve help

all: build

help:
	@echo "Targets: build, serve, clean"

build: clean $(DIST)/assets/css $(DIST)/assets/js $(DIST)/assets/img
	@echo "Build complete -> $(DIST)"

$(DIST)/assets/css:
	mkdir -p $(DIST)/assets/css
	@if command -v cleancss >/dev/null 2>&1; then \
		cleancss -o $(DIST)/assets/css/main.min.css $(CSS); \
	else \
		cp $(CSS) $(DIST)/assets/css/main.css; \
	fi

$(DIST)/assets/js:
	mkdir -p $(DIST)/assets/js
	@if command -v terser >/dev/null 2>&1; then \
		terser $(JS) -o $(DIST)/assets/js/main.min.js; \
	else \
		cp $(JS) $(DIST)/assets/js/main.js; \
	fi

$(DIST)/assets/img:
	mkdir -p $(DIST)/assets/img
	@if [ -d $(IMG_DIR) ]; then cp -r $(IMG_DIR)/* $(DIST)/assets/img/ || true; fi
	@cp $(HTML) $(DIST)/

serve:
	@echo "Serving from $(DIST) at http://localhost:8000"
	python -m http.server 8000 --directory $(DIST)

clean:
	rm -rf $(DIST)

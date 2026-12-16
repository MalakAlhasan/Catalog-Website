#!/bin/sh
# Opens the site on http://localhost:8000 (needed for the voice search microphone)
(sleep 1; open http://localhost:8000 2>/dev/null || xdg-open http://localhost:8000) &
python3 -m http.server 8000

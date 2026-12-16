@echo off
rem Opens the site on http://localhost:8000 (needed for the voice search microphone)
start http://localhost:8000
python -m http.server 8000

# Quick start script for Windows PowerShell
Write-Host "Starting AI Lead Capture System..." -ForegroundColor Green

# Check if virtual environment exists, if not create one
if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
}

# Activate virtual environment
Write-Host "Activating virtual environment..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1

# Install dependencies
Write-Host "Installing dependencies..." -ForegroundColor Yellow
pip install -r requirements.txt

# Check for API key
if (-not $env:GROQ_API_KEY) {
    Write-Host "`nWARNING: GROQ_API_KEY not found!" -ForegroundColor Red
    Write-Host "Please set your Groq API key:" -ForegroundColor Yellow
    Write-Host '  $env:GROQ_API_KEY="your-key-here"' -ForegroundColor Cyan
    Write-Host ""
}

# Run the application
Write-Host "Starting server..." -ForegroundColor Green
Write-Host "Open http://localhost:8000 in your browser" -ForegroundColor Cyan
python main.py


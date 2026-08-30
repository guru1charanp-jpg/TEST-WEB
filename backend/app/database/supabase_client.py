from supabase import create_client
from dotenv import load_dotenv
from pathlib import Path
import os

# Current file:
# backend/app/database/supabase_client.py
# Go up two folders to backend/
BACKEND_DIR = Path(__file__).resolve().parents[2]

# Exact .env path
ENV_PATH = BACKEND_DIR / ".env"

# Load backend/.env
load_dotenv(dotenv_path=ENV_PATH, override=True)

# Get variables
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_KEY")

# Debug - safe to keep temporarily
print("Looking for .env at:", ENV_PATH)
print(".env exists:", ENV_PATH.exists())

if not SUPABASE_URL:
    raise ValueError(
        f"SUPABASE_URL is missing in: {ENV_PATH}"
    )

if not SUPABASE_SERVICE_KEY:
    raise ValueError(
        f"SUPABASE_SERVICE_KEY is missing in: {ENV_PATH}"
    )

# Create Supabase client
supabaseObject = create_client(
    SUPABASE_URL,
    SUPABASE_SERVICE_KEY
)

# Use your Supabase schema
supabaseObject = supabaseObject.schema("olist")

print("Supabase connected successfully")
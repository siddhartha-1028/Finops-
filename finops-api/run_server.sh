#!/bin/bash

# --- Setup Virtual Environment and Dependencies (Windows Compatible) ---
echo "Setting up virtual environment and installing dependencies..."

# Create virtual environment (will use python/python3 based on what's available)
# Using 'python' instead of 'python3' for better compatibility on Windows/MinGW
python -m venv venv

# --- Activation Logic (Windows vs. Linux/Mac) ---
if [ -f venv/Scripts/activate ]; then
    # Windows/MinGW activation path
    source venv/Scripts/activate
else
    # Linux/Mac activation path (Fallback)
    source venv/bin/activate
fi

# Install required Python packages (including PySpark and Delta Lake)
# You can remove the pip upgrade steps since your output shows they were fine.
pip install uvicorn fastapi pydantic pandas matplotlib requests pyspark delta-spark

# --- Winutils Fix (Optional but Recommended for Windows) ---
# NOTE: This only warns you. If you want to fix the warning, you must 
# download Hadoop winutils.exe and set HADOOP_HOME.
# For simplicity, we skip the HADOOP_HOME fix for now, as Spark can run without it 
# for basic file operations, but you might see more warnings.

# --- Run the FastAPI Server ---
echo "Starting FastAPI server with Uvicorn..."
echo "Access the API documentation at http://127.0.0.1:8000/docs"

# IMPORTANT: Ensure GEMINI_API_KEY is set in your shell before running this script!
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
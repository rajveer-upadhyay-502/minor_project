import sys
from pathlib import Path
import pandas as pd

# Add backend to sys.path for test resolution
backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.services.profiler import profile_dataset

def test_profiler_summary():
    df = pd.DataFrame({
        "age": [25, 30, 35, None],
        "city": ["New York", "London", "Paris", "Tokyo"],
        "salary": [50000, 60000, 75000, 90000]
    })
    
    result = profile_dataset(df)
    assert "summary" in result
    assert result["summary"]["total_rows"] == 4
    assert result["summary"]["total_columns"] == 3
    assert result["summary"]["total_missing_cells"] == 1
    assert len(result["columns"]) == 3

def test_profiler_numeric_stats():
    df = pd.DataFrame({"score": [10.0, 20.0, 30.0]})
    result = profile_dataset(df)
    score_col = next(c for c in result["columns"] if c["name"] == "score")
    assert score_col["mean"] == 20.0
    assert score_col["min"] == 10.0
    assert score_col["max"] == 30.0

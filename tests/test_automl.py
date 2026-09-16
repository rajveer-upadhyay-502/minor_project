import sys
from pathlib import Path
import pandas as pd

backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.services.automl import run_automl

def test_run_automl_classification():
    # Synthetic dataset for fast verification
    df = pd.DataFrame({
        "f1": [1.0, 1.2, 0.9, 5.0, 5.2, 4.8, 1.1, 5.1, 0.8, 4.9],
        "f2": [0.5, 0.6, 0.4, 3.5, 3.6, 3.4, 0.5, 3.5, 0.4, 3.6],
        "target": ["A", "A", "A", "B", "B", "B", "A", "B", "A", "B"]
    })
    
    res = run_automl(df, target_column="target", task_type="classification", test_size=0.2)
    assert "leaderboard" in res
    assert len(res["leaderboard"]) > 0
    assert "recommendation" in res
    assert res["recommendation"]["best_model_name"] is not None
    assert res["artifact_file"] is not None

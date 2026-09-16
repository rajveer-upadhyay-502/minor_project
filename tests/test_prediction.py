import sys
from pathlib import Path
import pandas as pd

backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.services.automl import run_automl
from app.services.predictor import predict_single, predict_batch

def test_single_and_batch_prediction():
    df = pd.DataFrame({
        "f1": [1.0, 1.2, 0.9, 5.0, 5.2, 4.8, 1.1, 5.1, 0.8, 4.9],
        "f2": [0.5, 0.6, 0.4, 3.5, 3.6, 3.4, 0.5, 3.5, 0.4, 3.6],
        "target": ["A", "A", "A", "B", "B", "B", "A", "B", "A", "B"]
    })
    
    automl_res = run_automl(df, target_column="target", task_type="classification", test_size=0.2)
    model_filename = automl_res["artifact_file"]
    
    # Test single
    single_res = predict_single(model_filename, {"f1": 1.05, "f2": 0.55})
    assert "prediction" in single_res
    assert single_res["prediction"] in ["A", "B"]
    
    # Test batch
    batch_res = predict_batch(model_filename, [
        {"f1": 1.0, "f2": 0.5},
        {"f1": 5.0, "f2": 3.5}
    ])
    assert len(batch_res) == 2

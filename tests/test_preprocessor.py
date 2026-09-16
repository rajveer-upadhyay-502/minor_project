import sys
from pathlib import Path
import pandas as pd

backend_dir = Path(__file__).resolve().parent.parent / "backend"
sys.path.insert(0, str(backend_dir))

from app.services.preprocessor import prepare_dataset

def test_prepare_dataset_classification():
    df = pd.DataFrame({
        "feature_a": [1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0],
        "category_b": ["x", "y", "x", "y", "x", "y", "x", "y", "x", "y"],
        "label": ["cat", "dog", "cat", "dog", "cat", "dog", "cat", "dog", "cat", "dog"]
    })
    
    result = prepare_dataset(df, target_column="label", task_type="classification", test_size=0.2)
    assert result.X_train.shape[0] == 8
    assert result.X_test.shape[0] == 2
    assert result.preprocessor is not None
    assert len(result.feature_names) >= 2

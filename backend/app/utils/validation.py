import math
import numpy as np
import pandas as pd
from fastapi import HTTPException

def validate_dataset(df: pd.DataFrame) -> None:
    """Validate that the dataset is non-empty and has appropriate dimensions."""
    if df.empty:
        raise HTTPException(status_code=400, detail="The uploaded dataset is empty.")
    if len(df.columns) < 2:
        raise HTTPException(
            status_code=400,
            detail="The dataset must contain at least 2 columns (features and a target)."
        )

def validate_target_column(df: pd.DataFrame, target_column: str) -> None:
    """Validate that target column exists in dataset and has valid target distribution."""
    if target_column not in df.columns:
        raise HTTPException(
            status_code=400,
            detail=f"Target column '{target_column}' does not exist in dataset."
        )
    
    # Check if target column is entirely null
    if df[target_column].isna().all():
        raise HTTPException(
            status_code=400,
            detail=f"Target column '{target_column}' contains only missing (NaN) values."
        )
        
    valid_unique = int(df[target_column].dropna().nunique())
    if valid_unique < 2:
        raise HTTPException(
            status_code=400,
            detail=f"Target column '{target_column}' has fewer than 2 distinct values ({valid_unique} found). Machine learning requires at least 2 distinct classes/values to train."
        )

def sanitize_json_value(val):
    """Recursively replace NaN, Infinity, -Infinity with None or 0.0 for JSON compliance."""
    if isinstance(val, dict):
        return {k: sanitize_json_value(v) for k, v in val.items()}
    elif isinstance(val, list):
        return [sanitize_json_value(v) for v in val]
    elif isinstance(val, float):
        if math.isnan(val) or math.isinf(val):
            return None
        return val
    elif isinstance(val, (np.floating, np.integer)):
        fval = float(val)
        if math.isnan(fval) or math.isinf(fval):
            return None
        return fval
    elif isinstance(val, np.ndarray):
        return sanitize_json_value(val.tolist())
    return val

def detect_task_type(series: pd.Series) -> str:
    """Automatically infer if a task is classification or regression based on target column."""
    # Clean series of nulls for inference
    clean_series = series.dropna()
    if clean_series.empty:
        return "classification"

    unique_count = clean_series.nunique()
    
    # If object or categorical or boolean
    if clean_series.dtype == "object" or clean_series.dtype.name == "category" or clean_series.dtype == "bool":
        return "classification"
    
    # If numeric but low cardinality compared to total rows
    if unique_count <= 15 and (unique_count / len(clean_series)) < 0.2:
        return "classification"
        
    return "regression"

def validate_target_leakage(target_column: str, X_columns: list) -> None:
    """Check for target leakage in features."""
    if target_column in X_columns:
        raise HTTPException(
            status_code=400,
            detail=f"Target leakage detected: Target column '{target_column}' is in the feature set."
        )
        
    leaked_cols = [col for col in X_columns if col.startswith(f"{target_column}_")]
    if leaked_cols:
        raise HTTPException(
            status_code=400,
            detail=f"Potential target leakage detected: {len(leaked_cols)} features appear to be derived from the target '{target_column}' (e.g., {leaked_cols[0]})."
        )

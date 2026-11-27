import pandas as pd
import numpy as np
from app.utils.validation import detect_task_type

def profile_dataset(df: pd.DataFrame) -> dict:
    """Analyze dataframe structure, columns, types, null counts, and summary statistics."""
    total_rows = len(df)
    total_cols = len(df.columns)
    
    columns_info = []
    for col in df.columns:
        col_series = df[col]
        null_count = int(col_series.isna().sum())
        null_percentage = round((null_count / total_rows) * 100, 2) if total_rows > 0 else 0
        unique_count = int(col_series.nunique())
        dtype_str = str(col_series.dtype)
        
        col_stat = {
            "name": col,
            "dtype": dtype_str,
            "null_count": null_count,
            "null_percentage": null_percentage,
            "unique_count": unique_count,
            "sample_values": col_series.dropna().head(3).tolist(),
            "suggested_task": detect_task_type(col_series)
        }
        
        # Numeric column statistics
        if pd.api.types.is_numeric_dtype(col_series):
            clean_num = col_series.dropna()
            if not clean_num.empty:
                mean_val = clean_num.mean()
                col_stat["mean"] = round(float(mean_val), 3) if pd.notna(mean_val) else 0.0
                std_val = clean_num.std() if len(clean_num) > 1 else 0.0
                col_stat["std"] = round(float(std_val), 3) if pd.notna(std_val) else 0.0
                min_val = clean_num.min()
                col_stat["min"] = round(float(min_val), 3) if pd.notna(min_val) else 0.0
                max_val = clean_num.max()
                col_stat["max"] = round(float(max_val), 3) if pd.notna(max_val) else 0.0
                med_val = clean_num.median()
                col_stat["median"] = round(float(med_val), 3) if pd.notna(med_val) else 0.0
        
        columns_info.append(col_stat)

    # Missing cells total
    total_cells = total_rows * total_cols
    total_nulls = int(df.isna().sum().sum())
    missing_ratio = round((total_nulls / total_cells) * 100, 2) if total_cells > 0 else 0
    
    # Calculate numeric correlations if sufficient columns
    numeric_df = df.select_dtypes(include=[np.number])
    correlation_matrix = {}
    if len(numeric_df.columns) >= 2:
        corr = numeric_df.corr().fillna(0).round(2)
        correlation_matrix = corr.to_dict()

    return {
        "summary": {
            "total_rows": total_rows,
            "total_columns": total_cols,
            "total_missing_cells": total_nulls,
            "missing_ratio_pct": missing_ratio,
            "duplicate_rows": int(df.duplicated().sum()),
        },
        "columns": columns_info,
        "correlation": correlation_matrix,
        "preview": df.head(10).fillna("").to_dict(orient="records")
    }

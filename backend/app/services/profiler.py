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
                col_stat["mean"] = round(float(clean_num.mean()), 3)
                col_stat["std"] = round(float(clean_num.std()), 3) if len(clean_num) > 1 else 0
                col_stat["min"] = round(float(clean_num.min()), 3)
                col_stat["max"] = round(float(clean_num.max()), 3)
                col_stat["median"] = round(float(clean_num.median()), 3)
        
        columns_info.append(col_stat)

    # Missing cells total
    total_cells = total_rows * total_cols
    total_nulls = int(df.isna().sum().sum())
    missing_ratio = round((total_nulls / total_cells) * 100, 2) if total_cells > 0 else 0
    
    # Calculate numeric correlations if sufficient columns
    numeric_df = df.select_dtypes(include=[np.number])
    correlation_matrix = {}
    if len(numeric_df.columns) >= 2:
        corr = numeric_df.corr().round(2).replace({np.nan: 0})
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

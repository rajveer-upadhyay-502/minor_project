import numpy as np
import pandas as pd
from fastapi import HTTPException
from app.utils.file_handler import load_trained_model
from app.utils.validation import sanitize_json_value

def extract_feature_options(preprocessor) -> dict[str, list[str]]:
    """Extract known categorical options from a fitted ColumnTransformer."""
    options: dict[str, list[str]] = {}
    if preprocessor is None or not hasattr(preprocessor, "transformers_"):
        return options
    try:
        for name, transformer, cols in preprocessor.transformers_:
            if name == "cat" and hasattr(transformer, "named_steps"):
                encoder = transformer.named_steps.get("encoder")
                if encoder is not None and hasattr(encoder, "categories_"):
                    for col, cats in zip(cols, encoder.categories_):
                        options[str(col)] = [str(c) for c in cats if pd.notna(c)][:100]
    except Exception:
        pass
    return options

def _extract_numeric_columns(preprocessor) -> list[str]:
    """Return numeric feature column names from a fitted ColumnTransformer."""
    if preprocessor is None or not hasattr(preprocessor, "transformers_"):
        return []
    try:
        for name, _, cols in preprocessor.transformers_:
            if name == "num":
                return [str(c) for c in cols]
    except Exception:
        pass
    return []

def _prepare_inference_df(
    input_rows: list[dict],
    raw_features: list[str],
    preprocessor
) -> pd.DataFrame:
    """Build DataFrame with expected columns, case-insensitive category matching, and numeric coercion."""
    df_input = pd.DataFrame(input_rows)
    if raw_features:
        for f in raw_features:
            if f not in df_input.columns:
                df_input[f] = np.nan
        df_input = df_input[raw_features].copy()

    # Normalize empty strings to NaN
    df_input = df_input.replace(r"^\s*$", np.nan, regex=True)

    # Coerce numeric columns safely
    for num_col in _extract_numeric_columns(preprocessor):
        if num_col in df_input.columns:
            df_input[num_col] = pd.to_numeric(df_input[num_col], errors="coerce")

    # Case-insensitive matching for known categorical options
    feature_options = extract_feature_options(preprocessor)
    for col, opts in feature_options.items():
        if col in df_input.columns:
            lookup = {opt.strip().lower(): opt for opt in opts}
            df_input[col] = df_input[col].apply(
                lambda v: lookup.get(str(v).strip().lower(), v) if pd.notna(v) else np.nan
            )

    return df_input

def _format_prediction(val, task_type: str):
    if hasattr(val, "item"):
        val = val.item()
    if task_type == "regression" and isinstance(val, (int, float)):
        return round(float(val), 4)
    return val

def predict_single(model_filename: str, input_data: dict, user_id: str | None = None) -> dict:
    """Predict outcome for a single row of input features."""
    artifact = load_trained_model(model_filename, user_id=user_id)
    
    model = artifact["model"]
    preprocessor = artifact["preprocessor"]
    target_encoder = artifact.get("target_encoder")
    task_type = artifact.get("task_type", "classification")
    raw_features = artifact.get("raw_features", [])
    
    df_input = _prepare_inference_df([input_data], raw_features, preprocessor)
    
    try:
        X_trans = preprocessor.transform(df_input)
        raw_pred = model.predict(X_trans)
        
        if target_encoder is not None:
            predicted_value = target_encoder.inverse_transform(raw_pred)[0]
        else:
            predicted_value = raw_pred[0]
            
        probabilities = None
        if task_type == "classification" and hasattr(model, "predict_proba"):
            try:
                probs = model.predict_proba(X_trans)[0]
                classes = model.classes_
                if target_encoder is not None:
                    class_labels = target_encoder.inverse_transform(classes)
                else:
                    class_labels = classes
                probabilities = {
                    str(c): round(float(p), 4) for c, p in zip(class_labels, probs)
                }
            except Exception:
                probabilities = None
                
        return sanitize_json_value({
            "prediction": _format_prediction(predicted_value, task_type),
            "probabilities": probabilities,
            "task_type": task_type
        })
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")

def predict_batch(model_filename: str, input_rows: list[dict], user_id: str | None = None) -> list[dict]:
    """Predict outcome for a batch list of input feature records."""
    artifact = load_trained_model(model_filename, user_id=user_id)
    
    model = artifact["model"]
    preprocessor = artifact["preprocessor"]
    target_encoder = artifact.get("target_encoder")
    task_type = artifact.get("task_type", "classification")
    raw_features = artifact.get("raw_features", [])
    
    df_input = _prepare_inference_df(input_rows, raw_features, preprocessor)
        
    try:
        X_trans = preprocessor.transform(df_input)
        raw_preds = model.predict(X_trans)
        
        if target_encoder is not None:
            decoded_preds = target_encoder.inverse_transform(raw_preds)
        else:
            decoded_preds = raw_preds
            
        results = []
        for i, pred in enumerate(decoded_preds):
            results.append({"index": i, "prediction": _format_prediction(pred, task_type)})
            
        return sanitize_json_value(results)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Batch prediction failed: {str(e)}")

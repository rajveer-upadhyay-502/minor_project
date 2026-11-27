import numpy as np
import pandas as pd
from fastapi import HTTPException
from app.utils.file_handler import load_trained_model

def predict_single(model_filename: str, input_data: dict) -> dict:
    """Predict outcome for a single row of input features."""
    artifact = load_trained_model(model_filename)
    
    model = artifact["model"]
    preprocessor = artifact["preprocessor"]
    target_encoder = artifact.get("target_encoder")
    task_type = artifact.get("task_type", "classification")
    raw_features = artifact.get("raw_features", [])
    
    # Construct DataFrame for preprocessing
    df_input = pd.DataFrame([input_data])
    if raw_features:
        for f in raw_features:
            if f not in df_input.columns:
                df_input[f] = np.nan
        df_input = df_input[raw_features]
    
    try:
        X_trans = preprocessor.transform(df_input)
        raw_pred = model.predict(X_trans)
        
        # Decode target label if encoder exists
        if target_encoder is not None:
            predicted_value = target_encoder.inverse_transform(raw_pred)[0]
        else:
            predicted_value = raw_pred[0]
            
        # Optional probabilities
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
                
        return {
            "prediction": predicted_value if not hasattr(predicted_value, "item") else predicted_value.item(),
            "probabilities": probabilities,
            "task_type": task_type
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")

def predict_batch(model_filename: str, input_rows: list[dict]) -> list[dict]:
    """Predict outcome for a batch list of input feature records."""
    artifact = load_trained_model(model_filename)
    
    model = artifact["model"]
    preprocessor = artifact["preprocessor"]
    target_encoder = artifact.get("target_encoder")
    task_type = artifact.get("task_type", "classification")
    raw_features = artifact.get("raw_features", [])
    
    df_input = pd.DataFrame(input_rows)
    if raw_features:
        for f in raw_features:
            if f not in df_input.columns:
                df_input[f] = np.nan
        df_input = df_input[raw_features]
        
    try:
        X_trans = preprocessor.transform(df_input)
        raw_preds = model.predict(X_trans)
        
        if target_encoder is not None:
            decoded_preds = target_encoder.inverse_transform(raw_preds)
        else:
            decoded_preds = raw_preds
            
        results = []
        for i, pred in enumerate(decoded_preds):
            val = pred.item() if hasattr(pred, "item") else pred
            results.append({"index": i, "prediction": val})
            
        return results
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Batch prediction failed: {str(e)}")

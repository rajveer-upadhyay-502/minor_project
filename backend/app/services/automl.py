import time
import uuid
import numpy as np
import pandas as pd
from app.services.preprocessor import prepare_dataset
from app.services.evaluator import evaluate_classification, evaluate_regression
from app.services.recommender import recommend_best_model
from app.models.classification import get_classification_models
from app.models.regression import get_regression_models
from app.services.predictor import extract_feature_options
from app.utils.file_handler import save_trained_model
from app.utils.validation import sanitize_json_value

def extract_feature_importance(model, feature_names: list[str]) -> list[dict]:
    """Extract feature importances or coefficient magnitudes if available."""
    importances = []
    try:
        if hasattr(model, "feature_importances_"):
            raw_vals = model.feature_importances_
            for name, val in zip(feature_names, raw_vals):
                imp = float(val) if not (np.isnan(val) or np.isinf(val)) else 0.0
                importances.append({"feature": name, "importance": round(imp, 4)})
        elif hasattr(model, "coef_"):
            raw_vals = np.abs(model.coef_)
            if raw_vals.ndim > 1:
                raw_vals = np.mean(raw_vals, axis=0)
            # Normalize to sum to 1
            sum_vals = np.sum(raw_vals) if np.sum(raw_vals) > 0 else 1.0
            norm_vals = raw_vals / sum_vals
            for name, val in zip(feature_names, norm_vals):
                imp = float(val) if not (np.isnan(val) or np.isinf(val)) else 0.0
                importances.append({"feature": name, "importance": round(imp, 4)})
        
        # Sort descending
        importances.sort(key=lambda x: x["importance"], reverse=True)
    except Exception:
        pass
    
    return importances[:10]  # top 10

def run_automl(
    df: pd.DataFrame,
    target_column: str,
    task_type: str = "classification",
    test_size: float = 0.2,
    user_id: str | None = None
) -> dict:
    """Execute complete automated machine learning pipeline."""
    session_id = str(uuid.uuid4())[:8]
    
    # 1. Preprocess
    prep_res = prepare_dataset(
        df=df,
        target_column=target_column,
        task_type=task_type,
        test_size=test_size
    )
    
    # 2. Get algorithm pool
    n_classes = int(len(np.unique(prep_res.y_train))) if task_type == "classification" else 0
    candidate_models = (
        get_classification_models(n_classes=n_classes) if task_type == "classification" 
        else get_regression_models()
    )
    
    print("\n" + "="*40, flush=True)
    print(f"Target: {target_column}", flush=True)
    print(f"Detected Task: {task_type}", flush=True)
    print(f"X columns: {prep_res.feature_names}", flush=True)
    print(f"y: {target_column}", flush=True)
    print("="*40 + "\n", flush=True)
    
    leaderboard = []
    fitted_models = {}
    
    # 3. Train & evaluate all candidates
    n_train_samples = len(prep_res.X_train)
    for name, model in candidate_models.items():
        t0 = time.time()
        try:
            if hasattr(model, "n_neighbors"):
                model.n_neighbors = min(model.n_neighbors, max(1, n_train_samples // 3))
            model.fit(prep_res.X_train, prep_res.y_train)
            train_duration = round(time.time() - t0, 3)
            
            y_pred = model.predict(prep_res.X_test)
            
            if task_type == "classification":
                y_prob = None
                if n_classes <= 20 and hasattr(model, "predict_proba"):
                    try:
                        y_prob = model.predict_proba(prep_res.X_test)
                    except Exception:
                        pass
                metrics = evaluate_classification(prep_res.y_test, y_pred, y_prob)
            else:
                metrics = evaluate_regression(prep_res.y_test, y_pred)
                
            leaderboard.append({
                "model_name": name,
                "metrics": metrics,
                "training_time_sec": train_duration,
                "status": "Success"
            })
            fitted_models[name] = model
        except Exception as e:
            leaderboard.append({
                "model_name": name,
                "metrics": {},
                "training_time_sec": round(time.time() - t0, 3),
                "status": f"Failed: {str(e)}"
            })
            
    # 4. Recommend best model
    successful_runs = [m for m in leaderboard if m["status"] == "Success"]
    recommendation = recommend_best_model(successful_runs, task_type=task_type)
    best_model_name = recommendation.get("best_model_name")
    
    best_model = fitted_models.get(best_model_name)
    feature_importances = []
    model_filename = None
    
    if best_model:
        feature_importances = extract_feature_importance(best_model, prep_res.feature_names)
        # Package pipeline artifact
        artifact = {
            "model": best_model,
            "preprocessor": prep_res.preprocessor,
            "target_encoder": prep_res.target_encoder,
            "feature_names": prep_res.feature_names,
            "raw_features": prep_res.raw_features,
            "target_column": target_column,
            "task_type": task_type,
            "metrics": recommendation.get("metrics")
        }
        model_filename = f"model_{session_id}_{best_model_name.replace(' ', '_').lower()}.joblib"
        save_trained_model(artifact, model_filename, user_id=user_id)
        
    result_dict = {
        "session_id": session_id,
        "task_type": task_type,
        "target_column": target_column,
        "total_models_evaluated": len(candidate_models),
        "leaderboard": leaderboard,
        "recommendation": recommendation,
        "feature_importance": feature_importances,
        "artifact_file": model_filename,
        "features": prep_res.raw_features,
        "feature_options": extract_feature_options(prep_res.preprocessor),
    }
    return sanitize_json_value(result_dict)

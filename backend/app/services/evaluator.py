import numpy as np
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score, roc_auc_score,
    r2_score, mean_squared_error, mean_absolute_error, confusion_matrix
)

def evaluate_classification(y_true, y_pred, y_prob=None) -> dict:
    """Calculate comprehensive classification metrics."""
    acc = float(accuracy_score(y_true, y_pred))
    prec = float(precision_score(y_true, y_pred, average="weighted", zero_division=0))
    rec = float(recall_score(y_true, y_pred, average="weighted", zero_division=0))
    f1 = float(f1_score(y_true, y_pred, average="weighted", zero_division=0))
    
    # Safe confusion matrix conversion (skip huge matrices > 20 classes)
    n_unique_classes = len(np.unique(np.concatenate([np.asarray(y_true), np.asarray(y_pred)])))
    cm = confusion_matrix(y_true, y_pred).tolist() if n_unique_classes <= 20 else None
    
    metrics = {
        "accuracy": round(acc, 4) if not (np.isnan(acc) or np.isinf(acc)) else 0.0,
        "precision": round(prec, 4) if not (np.isnan(prec) or np.isinf(prec)) else 0.0,
        "recall": round(rec, 4) if not (np.isnan(rec) or np.isinf(rec)) else 0.0,
        "f1_score": round(f1, 4) if not (np.isnan(f1) or np.isinf(f1)) else 0.0,
        "roc_auc": None,
        "confusion_matrix": cm
    }
    
    if y_prob is not None:
        try:
            # If binary
            if len(np.unique(y_true)) == 2:
                if y_prob.ndim == 2 and y_prob.shape[1] >= 2:
                    prob_positive = y_prob[:, 1]
                else:
                    prob_positive = y_prob
                roc = float(roc_auc_score(y_true, prob_positive))
                metrics["roc_auc"] = round(roc, 4) if not (np.isnan(roc) or np.isinf(roc)) else None
            else:
                # Multi-class
                roc = float(roc_auc_score(y_true, y_prob, multi_class="ovr", average="weighted"))
                metrics["roc_auc"] = round(roc, 4) if not (np.isnan(roc) or np.isinf(roc)) else None
        except Exception:
            metrics["roc_auc"] = None
            
    return metrics

def evaluate_regression(y_true, y_pred) -> dict:
    """Calculate comprehensive regression metrics."""
    try:
        r2 = float(r2_score(y_true, y_pred))
        if np.isnan(r2) or np.isinf(r2):
            r2 = 0.0
    except Exception:
        r2 = 0.0
        
    try:
        mae = float(mean_absolute_error(y_true, y_pred))
        if np.isnan(mae) or np.isinf(mae):
            mae = 0.0
    except Exception:
        mae = 0.0
        
    try:
        mse = float(mean_squared_error(y_true, y_pred))
        if np.isnan(mse) or np.isinf(mse):
            mse = 0.0
    except Exception:
        mse = 0.0
        
    rmse = float(np.sqrt(mse)) if mse >= 0 else 0.0
    if np.isnan(rmse) or np.isinf(rmse):
        rmse = 0.0
    
    return {
        "r2_score": round(r2, 4),
        "mae": round(mae, 4),
        "mse": round(mse, 4),
        "rmse": round(rmse, 4)
    }

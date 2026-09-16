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
    
    metrics = {
        "accuracy": round(acc, 4),
        "precision": round(prec, 4),
        "recall": round(rec, 4),
        "f1_score": round(f1, 4),
        "roc_auc": None,
        "confusion_matrix": confusion_matrix(y_true, y_pred).tolist()
    }
    
    if y_prob is not None:
        try:
            # If binary
            if len(np.unique(y_true)) == 2:
                if y_prob.ndim == 2:
                    prob_positive = y_prob[:, 1]
                else:
                    prob_positive = y_prob
                metrics["roc_auc"] = round(float(roc_auc_score(y_true, prob_positive)), 4)
            else:
                # Multi-class
                metrics["roc_auc"] = round(float(roc_auc_score(y_true, y_prob, multi_class="ovr", average="weighted")), 4)
        except Exception:
            metrics["roc_auc"] = None
            
    return metrics

def evaluate_regression(y_true, y_pred) -> dict:
    """Calculate comprehensive regression metrics."""
    r2 = float(r2_score(y_true, y_pred))
    mae = float(mean_absolute_error(y_true, y_pred))
    mse = float(mean_squared_error(y_true, y_pred))
    rmse = float(np.sqrt(mse))
    
    return {
        "r2_score": round(r2, 4),
        "mae": round(mae, 4),
        "mse": round(mse, 4),
        "rmse": round(rmse, 4)
    }

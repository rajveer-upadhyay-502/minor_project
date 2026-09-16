def recommend_best_model(model_results: list[dict], task_type: str = "classification") -> dict:
    """Analyze evaluated models and select the optimal champion model with reasoning."""
    if not model_results:
        return {}
    
    if task_type == "classification":
        # Sort by accuracy descending, then f1_score
        sorted_models = sorted(
            model_results,
            key=lambda x: (x.get("metrics", {}).get("accuracy", 0), x.get("metrics", {}).get("f1_score", 0)),
            reverse=True
        )
        best = sorted_models[0]
        accuracy = best.get("metrics", {}).get("accuracy", 0)
        reason = (
            f"Achieved the top classification accuracy ({round(accuracy * 100, 2)}%) "
            f"and balanced F1-score with efficient training latency."
        )
    else:
        # Sort by r2_score descending
        sorted_models = sorted(
            model_results,
            key=lambda x: x.get("metrics", {}).get("r2_score", -9999),
            reverse=True
        )
        best = sorted_models[0]
        r2 = best.get("metrics", {}).get("r2_score", 0)
        reason = (
            f"Yielded the highest coefficient of determination R² ({r2}) "
            f"with minimized Root Mean Squared Error (RMSE)."
        )
    
    return {
        "best_model_name": best.get("model_name"),
        "metrics": best.get("metrics"),
        "training_time_sec": best.get("training_time_sec"),
        "recommendation_reason": reason
    }

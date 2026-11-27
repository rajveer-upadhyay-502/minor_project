from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from sklearn.tree import DecisionTreeRegressor
from sklearn.neighbors import KNeighborsRegressor

def get_regression_models() -> dict:
    """Return a dictionary of candidate regression algorithms with sensible defaults."""
    return {
        "Random Forest Regressor": RandomForestRegressor(n_estimators=50, max_depth=12, random_state=42),
        "Gradient Boosting Regressor": GradientBoostingRegressor(n_estimators=40, max_depth=3, random_state=42),
        "Linear Regression": LinearRegression(),
        "Ridge Regression": Ridge(alpha=1.0, random_state=42),
        "Lasso Regression": Lasso(alpha=0.1, random_state=42),
        "Decision Tree Regressor": DecisionTreeRegressor(max_depth=10, random_state=42),
        "K-Nearest Neighbors Regressor": KNeighborsRegressor(n_neighbors=5)
    }

from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.svm import LinearSVC
from sklearn.calibration import CalibratedClassifierCV

def get_classification_models() -> dict:
    """Return a dictionary of candidate classification algorithms with sensible defaults."""
    return {
        "Random Forest": RandomForestClassifier(n_estimators=50, max_depth=12, random_state=42),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=40, max_depth=3, random_state=42),
        "Logistic Regression": LogisticRegression(max_iter=500, random_state=42),
        "Decision Tree": DecisionTreeClassifier(max_depth=10, random_state=42),
        "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=5),
        "Support Vector Machine": CalibratedClassifierCV(LinearSVC(dual="auto", max_iter=1000, random_state=42))
    }

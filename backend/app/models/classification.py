from sklearn.linear_model import LogisticRegression, RidgeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.svm import LinearSVC
from sklearn.calibration import CalibratedClassifierCV

def get_classification_models(n_classes: int = 2) -> dict:
    """Return candidate classification algorithms tuned for dataset cardinality."""
    if n_classes > 20:
        # High-cardinality multi-class mode: avoids O(K) tree/SVM explosions
        return {
            "Random Forest": RandomForestClassifier(n_estimators=25, max_depth=12, random_state=42),
            "Decision Tree": DecisionTreeClassifier(max_depth=12, random_state=42),
            "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=5),
            "Ridge Classifier": RidgeClassifier(random_state=42),
            "Gaussian Naive Bayes": GaussianNB(),
            "Logistic Regression": LogisticRegression(max_iter=30, random_state=42),
        }

    return {
        "Random Forest": RandomForestClassifier(n_estimators=50, max_depth=12, random_state=42),
        "Gradient Boosting": GradientBoostingClassifier(n_estimators=40, max_depth=3, random_state=42),
        "Logistic Regression": LogisticRegression(max_iter=500, random_state=42),
        "Decision Tree": DecisionTreeClassifier(max_depth=10, random_state=42),
        "K-Nearest Neighbors": KNeighborsClassifier(n_neighbors=5),
        "Support Vector Machine": CalibratedClassifierCV(LinearSVC(dual="auto", max_iter=1000, random_state=42))
    }

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder, LabelEncoder
from app.utils.validation import validate_target_leakage

class PreprocessingResult:
    def __init__(self, X_train, X_test, y_train, y_test, preprocessor, feature_names, raw_features, target_encoder=None):
        self.X_train = X_train
        self.X_test = X_test
        self.y_train = y_train
        self.y_test = y_test
        self.preprocessor = preprocessor
        self.feature_names = feature_names
        self.raw_features = raw_features
        self.target_encoder = target_encoder

def prepare_dataset(
    df: pd.DataFrame,
    target_column: str,
    task_type: str = "classification",
    test_size: float = 0.2,
    random_state: int = 42
) -> PreprocessingResult:
    """Preprocess raw DataFrame into train/test splits with imputation and scaling."""
    df_clean = df.dropna(subset=[target_column]).copy()
    
    X = df_clean.drop(columns=[target_column])
    y = df_clean[target_column]
    
    # Drop all-null columns from features to prevent imputer issues
    null_cols = [c for c in X.columns if X[c].isna().all()]
    if null_cols:
        X = X.drop(columns=null_cols)
    
    validate_target_leakage(target_column, X.columns.tolist())
    
    target_encoder = None
    if task_type == "classification" and (y.dtype == "object" or y.dtype.name == "category" or isinstance(y.iloc[0], str)):
        target_encoder = LabelEncoder()
        y = target_encoder.fit_transform(y)
    
    # Identify numeric and categorical columns
    numeric_features = X.select_dtypes(include=[np.number]).columns.tolist()
    categorical_features = [c for c in X.columns if c not in numeric_features]
    
    # Numerical pipeline: Median impute + standard scale
    numeric_transformer = Pipeline(steps=[
        ("imputer", SimpleImputer(strategy="median")),
        ("scaler", StandardScaler())
    ])
    
    # Categorical pipeline: Most frequent impute + OneHot (with max_categories for efficiency)
    categorical_transformer = Pipeline(steps=[
        ("imputer", SimpleImputer(strategy="most_frequent")),
        ("encoder", OneHotEncoder(max_categories=30, handle_unknown="ignore", sparse_output=False))
    ])
    
    transformers = []
    if numeric_features:
        transformers.append(("num", numeric_transformer, numeric_features))
    if categorical_features:
        transformers.append(("cat", categorical_transformer, categorical_features))
        
    preprocessor = ColumnTransformer(transformers=transformers, remainder="drop")
    
    X_train_raw, X_test_raw, y_train, y_test = train_test_split(
        X, y, test_size=test_size, random_state=random_state
    )
    
    X_train = preprocessor.fit_transform(X_train_raw)
    X_test = preprocessor.transform(X_test_raw)
    
    # Extract transformed feature names
    feature_names = []
    if numeric_features:
        feature_names.extend(numeric_features)
    if categorical_features:
        try:
            cat_encoder = preprocessor.named_transformers_["cat"].named_steps["encoder"]
            encoded_names = cat_encoder.get_feature_names_out(categorical_features).tolist()
            feature_names.extend(encoded_names)
        except Exception:
            feature_names.extend(categorical_features)
            
    return PreprocessingResult(
        X_train=X_train,
        X_test=X_test,
        y_train=y_train,
        y_test=y_test,
        preprocessor=preprocessor,
        feature_names=feature_names,
        raw_features=X.columns.tolist(),
        target_encoder=target_encoder
    )

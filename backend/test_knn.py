from sklearn.neighbors import KNeighborsRegressor
import numpy as np

try:
    X = np.array([[1, 2], [3, 4], [5, 6]])
    y = np.array(["setosa", "versicolor", "virginica"])
    model = KNeighborsRegressor(n_neighbors=1)
    model.fit(X, y)
    print("KNeighborsRegressor fit successfully on strings!")
    print("Predictions:", model.predict(X))
except Exception as e:
    print("KNeighborsRegressor failed:", e)

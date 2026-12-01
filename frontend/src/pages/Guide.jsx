import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, GraduationCap, Smile, HelpCircle } from 'lucide-react';

const KNOWLEDGE_ITEMS = [
  {
    term: 'AutoML (Automated Machine Learning)',
    category: 'Basics',
    simple: 'A smart helper that automatically cleans your data, tests several different prediction methods, and picks the winner for you.',
    graduate: 'End-to-end automation of the ML pipeline: feature preprocessing (imputation, scaling, encoding), multi-model training, evaluation, and model selection.',
    example: 'Instead of writing 200 lines of Python code to test 6 algorithms, you click one button and get the best model.',
  },
  {
    term: 'Dataset, Rows & Columns',
    category: 'Data Basics',
    simple: 'A dataset is just a table (like Excel). Each Row is one item or person, and each Column is one piece of information about it.',
    graduate: 'Structured tabular matrix where rows represent observations/samples (N) and columns represent features (X) plus the target variable (y).',
    example: 'In a student table, each student is a Row. Age, Study Hours, and Final Grade are Columns.',
  },
  {
    term: 'Target Column (Label)',
    category: 'Data Basics',
    simple: 'The "answer column" you want the computer to learn how to guess for new data.',
    graduate: 'The dependent variable (y) used as ground truth during supervised learning, predicted from the independent feature set (X).',
    example: 'If you want to predict house prices, "Price" is your Target Column.',
  },
  {
    term: 'Features (Inputs)',
    category: 'Data Basics',
    simple: 'All the clue columns that help the computer guess the Target answer.',
    graduate: 'Independent input variables (X) transformed via numeric scaling and categorical encoding before model fitting.',
    example: 'Bedrooms, Square Feet, and Location are the Features used to guess the House Price.',
  },
  {
    term: 'Missing Values (Nulls / Empty Cells)',
    category: 'Data Basics',
    simple: 'Blank spots in your table where information was forgotten or not recorded. ModelForge fills these blanks automatically so training never crashes.',
    graduate: 'NaN/null entries handled via statistical imputation: median imputation for numerical features and most-frequent (mode) imputation for categorical features.',
    example: 'If 10 people forgot to write their age, ModelForge safely fills in the middle (median) age during training.',
  },
  {
    term: 'Duplicate Rows',
    category: 'Data Basics',
    simple: 'Exact copy-paste rows that appear more than once in your table.',
    graduate: 'Identical observation records across all columns that can bias evaluation metrics if repeated across train and test splits.',
    example: 'The exact same order recorded twice by accident.',
  },
  {
    term: 'Classification',
    category: 'Task Types',
    simple: 'Teaching the computer to sort things into named groups or categories.',
    graduate: 'Supervised learning task where the target variable y is discrete/categorical (binary or multi-class), predicting class labels and probabilities.',
    example: 'Is this email "Spam" or "Not Spam"? Will a student "Pass" or "Fail"?',
  },
  {
    term: 'Regression',
    category: 'Task Types',
    simple: 'Teaching the computer to guess an exact number on a continuous scale.',
    graduate: 'Supervised learning task where the target variable y is continuous numeric, minimizing prediction error between y_true and y_pred.',
    example: 'How much will this house cost ($245,000)? What will tomorrow’s temperature be (28.5°C)?',
  },
  {
    term: 'Validation Split (Test Size)',
    category: 'Basics',
    simple: 'Hiding some rows as a "practice quiz" so we can fairly check if the AI truly learned instead of memorizing answers.',
    graduate: 'Hold-out train/test partition (e.g., 80% train / 20% validation) used to evaluate out-of-sample generalization on unseen data.',
    example: 'A 20% split uses 80 rows to study and 20 hidden rows for the final exam.',
  },
  {
    term: 'Accuracy',
    category: 'Scores & Metrics',
    simple: 'Out of 100 guesses, how many did the AI get completely right? Higher is better (100% is perfect).',
    graduate: 'Classification metric defined as (TP + TN) / Total Samples, measuring overall correctness across all classes.',
    example: 'If the AI gets 92 out of 100 test questions right, Accuracy is 92%.',
  },
  {
    term: 'Precision & Recall',
    category: 'Scores & Metrics',
    simple: 'Precision = when the AI says "Yes", how often is it right? Recall = out of all real "Yes" cases, how many did it catch?',
    graduate: 'Precision = TP / (TP + FP) measuring positive predictive reliability; Recall = TP / (TP + FN) measuring sensitivity / true positive rate.',
    example: 'In medical testing, high Recall ensures sick patients are not missed; high Precision ensures healthy people aren’t falsely alarmed.',
  },
  {
    term: 'F1 Score',
    category: 'Scores & Metrics',
    simple: 'A single balanced grade (from 0 to 1) that combines Precision and Recall together. Closer to 1.0 is better.',
    graduate: 'Harmonic mean of Precision and Recall: 2 × (Precision × Recall) / (Precision + Recall), weighted across classes—especially useful on imbalanced datasets.',
    example: 'An F1 Score of 0.95 means the model has very few false alarms and very few missed cases.',
  },
  {
    term: 'Confusion Matrix',
    category: 'Scores & Metrics',
    simple: 'A score grid showing where the AI guessed right (diagonal boxes) and where it mixed up one group for another.',
    graduate: 'N×N contingency table comparing actual ground-truth classes (rows) against predicted classes (columns); diagonal entries represent correct predictions.',
    example: 'If 45 Apples were called Apples and 5 Apples were mistakenly called Oranges, you see those exact counts in the grid.',
  },
  {
    term: 'R² Score (R-Squared)',
    category: 'Scores & Metrics',
    simple: 'A score for number guessing (Regression) showing how well the AI matches real patterns. 1.0 is perfect; 0 means it’s just guessing the average.',
    graduate: 'Coefficient of determination measuring the proportion of variance in the dependent target explained by the regression model (1 - SS_res / SS_tot).',
    example: 'An R² of 0.85 means the model explains 85% of why numbers go up or down.',
  },
  {
    term: 'RMSE & MAE (Prediction Error)',
    category: 'Scores & Metrics',
    simple: 'How far off the AI’s number guesses are on average. Smaller is better (0 means zero mistakes).',
    graduate: 'MAE = mean(|y - ŷ|) measures average absolute error; RMSE = sqrt(mean((y - ŷ)²)) penalizes larger outlier errors more heavily, in target units.',
    example: 'If predicting house prices and MAE is $5,000, guesses are typically off by about $5,000.',
  },
  {
    term: 'Feature Importance',
    category: 'Scores & Metrics',
    simple: 'Shows which columns were the biggest clues when the AI made its decision.',
    graduate: 'Normalized relative weights derived from tree impurity reduction (feature_importances_) or linear coefficient magnitudes (|coef_|), ranked top 10.',
    example: 'When predicting salary, "Years of Experience" might be the #1 most important clue.',
  },
  {
    term: 'Random Forest & Decision Tree',
    category: 'AI Models',
    simple: 'A Decision Tree plays "20 Questions" (if yes, go left; if no, go right). A Random Forest builds 50 different trees and takes a group vote.',
    graduate: 'CART decision tree splits features via Gini/MSE criteria; Random Forest is an ensemble bagging classifier/regressor aggregating decorrelated trees.',
    example: 'Instead of trusting 1 judge, Random Forest asks a panel of 50 judges and picks the majority answer.',
  },
  {
    term: 'Gradient Boosting',
    category: 'AI Models',
    simple: 'A team of small AI models built one after another, where each new model learns specifically from the mistakes of the previous ones.',
    graduate: 'Sequential additive ensemble optimizing a differentiable loss function by iteratively fitting weak decision trees to pseudo-residuals.',
    example: 'Like studying for a test by redoing only the questions you got wrong on the last practice quiz.',
  },
  {
    term: 'Linear & Logistic Regression',
    category: 'AI Models',
    simple: 'Linear draws the best straight trend line through numbers. Logistic draws an S-shaped boundary to separate groups.',
    graduate: 'Parametric generalized linear models: OLS/Ridge/Lasso minimize squared error with optional L2/L1 regularization; Logistic Regression models class probabilities via sigmoid/softmax.',
    example: 'Drawing a line connecting study hours to test scores.',
  },
  {
    term: 'K-Nearest Neighbors (KNN) & SVM',
    category: 'AI Models',
    simple: 'KNN looks at the 5 closest similar examples and copies the majority. SVM draws the widest possible dividing fence between groups.',
    graduate: 'KNN is a non-parametric instance-based learner using Euclidean distance (k=5); LinearSVC maximizes the separating hyperplane margin with calibrated probabilities.',
    example: 'If 4 out of 5 houses on your street sold for $300k, KNN guesses yours is around $300k too.',
  },
  {
    term: 'Live Inference & Model Artifact (.joblib)',
    category: 'Basics',
    simple: 'Inference means using the finished, saved AI brain (.joblib file) to answer brand-new questions.',
    graduate: 'Deployment phase executing preprocessor.transform() and model.predict() on unseen JSON payloads using a serialized scikit-learn pipeline artifact.',
    example: 'Downloading the `.joblib` file lets you reuse your trained model in any Python app without retraining.',
  },
];

const CATEGORIES = ['All', 'Basics', 'Data Basics', 'Task Types', 'Scores & Metrics', 'AI Models'];

export default function Guide() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = KNOWLEDGE_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.term.toLowerCase().includes(q) ||
      item.simple.toLowerCase().includes(q) ||
      item.graduate.toLowerCase().includes(q) ||
      item.example.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="rounded-3xl border border-neutral-800 bg-neutral-950 p-7 md:p-10 space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white text-black text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Guide &amp; Knowledge Base</span>
        </div>

        <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
          Every word explained — simply &amp; technically.
        </h1>

        <p className="text-sm text-neutral-300 max-w-3xl leading-relaxed">
          Whether you are seeing Machine Learning for the very first time or presenting an academic project, this page translates every button, chart, and score in ModelForge into both <span className="text-white font-semibold">plain everyday English</span> and <span className="text-white font-semibold">technical ML terminology</span>.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            to="/dataset"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-semibold transition"
          >
            <span>Try It Now: Upload Data</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* 4-Step Quick Walkthrough */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-white">Quick Step-by-Step User Guide</h2>
          <p className="text-xs text-neutral-400">How to go from a raw spreadsheet to a working AI prediction in under a minute.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              num: '1',
              title: 'Upload Your File',
              body: 'Go to "1. Upload Data" and pick a .csv or .xlsx file. ModelForge immediately checks rows, columns, and missing cells.',
              link: '/dataset',
            },
            {
              num: '2',
              title: 'Choose the Target',
              body: 'Go to "2. Train AI", pick the column you want to predict, verify Classification vs Regression, and launch training.',
              link: '/training',
            },
            {
              num: '3',
              title: 'Compare Models',
              body: 'On "3. Results & Scores", view the #1 Champion model, accuracy/error metrics, top clue columns, and full leaderboard.',
              link: '/results',
            },
            {
              num: '4',
              title: 'Make Predictions',
              body: 'Go to "4. Try Prediction", fill in sample feature values, and click Predict to see the AI answer live.',
              link: '/prediction',
            },
          ].map((s) => (
            <Link
              key={s.num}
              to={s.link}
              className="p-5 rounded-2xl border border-neutral-800 bg-neutral-950 hover:border-white transition space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white text-black text-xs font-bold">
                  {s.num}
                </span>
                <h3 className="text-sm font-bold text-white">{s.title}</h3>
                <p className="text-xs text-neutral-300 leading-relaxed">{s.body}</p>
              </div>
              <span className="text-[11px] font-semibold text-white pt-2 inline-flex items-center space-x-1">
                <span>Open Step {s.num}</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Classification vs Regression Cheat Sheet */}
      <section className="rounded-2xl border border-neutral-800 bg-neutral-950 p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <HelpCircle className="w-4 h-4 text-white" />
          <h2 className="text-base font-bold text-white">Which Task Should I Choose? (Classification vs Regression)</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl border border-neutral-800 bg-black space-y-2">
            <div className="inline-block px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-bold uppercase">
              Classification (Sorting into Groups)
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Pick this when the Target column is a <strong className="text-white">name, label, Yes/No, or small set of categories</strong>.
            </p>
            <ul className="text-xs text-neutral-400 space-y-1 list-disc list-inside">
              <li>Example: Species = "Setosa", "Versicolor", or "Virginica"</li>
              <li>Example: Loan Approved = "Yes" or "No"</li>
              <li>Main Scores: <span className="text-white font-mono">Accuracy, F1 Score, Precision, Recall</span></li>
            </ul>
          </div>

          <div className="p-5 rounded-xl border border-neutral-800 bg-black space-y-2">
            <div className="inline-block px-2.5 py-0.5 rounded border border-white text-white text-[11px] font-bold uppercase">
              Regression (Guessing a Number)
            </div>
            <p className="text-xs text-neutral-300 leading-relaxed">
              Pick this when the Target column is a <strong className="text-white">continuous number or measurement</strong> that can take many values.
            </p>
            <ul className="text-xs text-neutral-400 space-y-1 list-disc list-inside">
              <li>Example: House Price = 245,000, 310,500, etc.</li>
              <li>Example: Monthly Sales or Temperature = 28.4</li>
              <li>Main Scores: <span className="text-white font-mono">R² Score, RMSE, MAE, MSE</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Searchable Dual-Audience Dictionary */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">ML Dictionary (5th Grade + Graduate Level)</h2>
            <p className="text-xs text-neutral-400">
              Search or filter any concept shown in ModelForge.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search any word (e.g. F1, RMSE, Null)..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-white"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition ${
                activeCategory === cat
                  ? 'bg-white text-black border-white'
                  : 'bg-black text-neutral-300 border-neutral-800 hover:border-white hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        {filtered.length === 0 ? (
          <div className="p-8 rounded-2xl border border-neutral-800 bg-neutral-950 text-center text-xs text-neutral-400">
            No matching terms found for "{search}". Try clearing your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => (
              <div
                key={item.term}
                className="p-5 rounded-2xl border border-neutral-800 bg-neutral-950 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-white">{item.term}</h3>
                    <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border border-neutral-700 bg-black text-neutral-300">
                      {item.category}
                    </span>
                  </div>

                  {/* 5th Grade Explanation */}
                  <div className="p-3.5 rounded-xl bg-black border border-neutral-800 space-y-1">
                    <div className="flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-white">
                      <Smile className="w-3.5 h-3.5" />
                      <span>In Simple Words (5th Grade)</span>
                    </div>
                    <p className="text-xs text-neutral-200 leading-relaxed">{item.simple}</p>
                  </div>

                  {/* Graduate Level Explanation */}
                  <div className="p-3.5 rounded-xl bg-neutral-900/50 border border-neutral-800/80 space-y-1">
                    <div className="flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-300">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>Technical Definition (Graduate)</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed">{item.graduate}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-900 text-[11px] text-neutral-400">
                  <span className="text-white font-semibold">Example:</span> {item.example}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

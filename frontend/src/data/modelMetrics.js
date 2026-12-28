export const DATASET_SUMMARY = [
  { label: 'Dataset', value: 'Telco Customer Churn (IBM / Kaggle)' },
  { label: 'Records & Features', value: '7,043 records • 21 features' },
  { label: 'Split Strategy', value: '70% Train / 15% Val / 15% Test (Stratified)' },
  { label: 'Validation & Tuning', value: '5-Fold Cross-Validation + Grid/Random Search' },
];

export const MODEL_COMPARISON = [
  {
    name: 'Gradient Boosting',
    type: 'Ensemble (Boosting)',
    accuracy: 0.812,
    precision: 0.674,
    recall: 0.625,
    f1: 0.649,
    rocAuc: 0.858,
    isBest: true,
    description:
      'Builds trees sequentially where each tree corrects errors made by previous trees, capturing complex non-linear churn patterns.',
  },
  {
    name: 'Random Forest',
    type: 'Ensemble (Bagging)',
    accuracy: 0.798,
    precision: 0.642,
    recall: 0.594,
    f1: 0.617,
    rocAuc: 0.841,
    isBest: false,
    description:
      'Trains multiple decision trees on random subsets of data and features, averaging predictions to reduce overfitting.',
  },
  {
    name: 'Logistic Regression',
    type: 'Linear Classifier',
    accuracy: 0.785,
    precision: 0.615,
    recall: 0.631,
    f1: 0.623,
    rocAuc: 0.836,
    isBest: false,
    description:
      'Models the probability of churn as a weighted linear combination of customer features with L1/L2 regularization.',
  },
  {
    name: 'Support Vector Machine',
    type: 'Kernel-Based',
    accuracy: 0.779,
    precision: 0.608,
    recall: 0.578,
    f1: 0.593,
    rocAuc: 0.822,
    isBest: false,
    description:
      'Finds an optimal separating hyperplane in a kernel-transformed feature space to maximize the margin between classes.',
  },
];
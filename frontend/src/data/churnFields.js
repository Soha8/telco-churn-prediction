export const INITIAL_FORM_STATE = {
  // 1. Demographics & Account
  gender: 'Female',
  SeniorCitizen: 0,
  Partner: 'No',
  Dependents: 'No',
  tenure: '',

  // 2. Contract & Billing
  Contract: 'Month-to-month',
  PaperlessBilling: 'Yes',
  PaymentMethod: 'Electronic check',
  MonthlyCharges: '',
  TotalCharges: '',

  // 3. Subscribed Services
  PhoneService: 'Yes',
  MultipleLines: 'No',
  InternetService: 'Fiber optic',
  OnlineSecurity: 'No',
  OnlineBackup: 'No',
  DeviceProtection: 'No',
  TechSupport: 'No',
  StreamingTV: 'No',
  StreamingMovies: 'No',
};

export const FIELD_OPTIONS = {
  gender: ['Female', 'Male'],
  SeniorCitizen: [
    { label: 'No', value: 0 },
    { label: 'Yes', value: 1 },
  ],
  yesNo: ['Yes', 'No'],
  Contract: ['Month-to-month', 'One year', 'Two year'],
  PaymentMethod: [
    'Electronic check',
    'Mailed check',
    'Bank transfer (automatic)',
    'Credit card (automatic)',
  ],
  MultipleLines: ['No', 'Yes', 'No phone service'],
  InternetService: ['DSL', 'Fiber optic', 'No'],
  internetAddon: ['No', 'Yes', 'No internet service'],
}
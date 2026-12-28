export function validateChurnForm(formData) {
  const errors = {};

  // Validate tenure
  if (formData.tenure === '' || formData.tenure === null) {
    errors.tenure = 'Please enter how many months the customer has stayed (e.g., 12).';
  } else {
    const tenure = Number(formData.tenure);
    if (!Number.isInteger(tenure) || tenure < 0 || tenure > 100) {
      errors.tenure = 'Tenure must be a whole number between 0 and 100 months.';
    }
  }

  // Validate MonthlyCharges
  if (formData.MonthlyCharges === '' || formData.MonthlyCharges === null) {
    errors.MonthlyCharges = 'Please enter the monthly charge amount (e.g., 70.50).';
  } else {
    const monthly = Number(formData.MonthlyCharges);
    if (Number.isNaN(monthly) || monthly <= 0 || monthly > 500) {
      errors.MonthlyCharges = 'Monthly charges must be a positive number up to $500.';
    }
  }

  // Validate TotalCharges
  if (formData.TotalCharges === '' || formData.TotalCharges === null) {
    errors.TotalCharges = 'Please enter the total charges billed to the customer.';
  } else {
    const total = Number(formData.TotalCharges);
    if (Number.isNaN(total) || total < 0 || total > 50000) {
      errors.TotalCharges = 'Total charges must be a valid non-negative amount.';
    }
  }

  return errors;
}

export function buildPredictionPayload(formData) {
  return {
    ...formData,
    SeniorCitizen: Number(formData.SeniorCitizen),
    tenure: Number(formData.tenure),
    MonthlyCharges: Number(formData.MonthlyCharges),
    TotalCharges: Number(formData.TotalCharges),
  };
}
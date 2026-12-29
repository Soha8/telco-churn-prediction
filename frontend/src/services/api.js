const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const USE_MOCK = true;

function mockPredict(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      let score = 0.22;
      if (payload.Contract === 'Month-to-month') score += 0.32;
      if (payload.Contract === 'Two year') score -= 0.14;
      if (payload.tenure < 12) score += 0.18;
      if (payload.tenure > 36) score -= 0.12;
      if (payload.InternetService === 'Fiber optic') score += 0.12;
      if (payload.PaymentMethod === 'Electronic check') score += 0.08;
      if (payload.MonthlyCharges > 80) score += 0.08;

      const probability = Math.min(0.95, Math.max(0.05, Number(score.toFixed(3))));
      resolve({
        prediction: probability >= 0.5 ? 'Churn' : 'No Churn',
        probability,
        isMock: true,
      });
    }, 600);
  });
}

export async function predictChurn(payload) {
  if (USE_MOCK) {
    return mockPredict(payload);
  }

  const response = await fetch(`${API_BASE_URL}/api/predict`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = 'Unable to get prediction from the server. Please try again.';
    try {
      const errData = await response.json();
      if (typeof errData.detail === 'string') message = errData.detail;
      else if (errData.error) message = errData.error;
    } catch {
      // keep default friendly message
    }
    throw new Error(message);
  }

  const data = await response.json();
  const rawProb = Number(data.probability);
  const probability = rawProb > 1 ? rawProb / 100 : rawProb;

  return {
    prediction: data.prediction,
    probability,
    isMock: false,
  };
}
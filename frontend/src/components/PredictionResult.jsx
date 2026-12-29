import {
  AlertTriangle,
  Loader2,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'

function PredictionResult({ result, isLoading, error }) {
  {/* Loading state */}
  if (isLoading) {
    return (
      <div className='flex flex-col items-center justify-center bg-second-bg border border-gray-800 rounded-md p-8 text-center'>
        <Loader2 className='w-9 h-9 animate-spin text-main' />
        <p className='mt-3 text-sm font-semibold text-text-primary'>
          Calculating prediction...
        </p>
        <p className='mt-1 text-xs text-text-secondary'>
          Please wait a moment
        </p>
      </div>
    )
  }

  {/* Error state */}
  if (error) {
    return (
      <div className='bg-red-950/50 border border-red-500/60 rounded-md p-6'>
        <div className='flex items-start gap-3'>
          <AlertTriangle className='w-5 h-5 mt-0.5 shrink-0 text-red-400' />
          <div>
            <h3 className='text-sm font-bold text-red-300'>
              Prediction Failed
            </h3>
            <p className='mt-1 text-sm text-red-200/90'>{error}</p>
          </div>
        </div>
      </div>
    )
  }

  {/* Empty state */}
  if (!result) {
    return (
      <div className='bg-second-bg border border-dashed border-gray-700 rounded-md p-8 text-center'>
        <div className='mx-auto flex items-center justify-center w-12 h-12 rounded-md border border-main/40 bg-bg-main text-main'>
          <TrendingUp className='w-6 h-6' />
        </div>
        <h3 className='mt-4 text-base font-bold text-text-primary'>
          <span className='text-main'>Prediction</span> Result
        </h3>
        <p className='mt-2 text-sm text-text-secondary leading-relaxed'>
          Fill in the customer form and click <span className='text-main'>Predict Churn</span> to view the risk level and probability score here.
        </p>
      </div>
    )
  }

  const isChurn = result.prediction === 'Churn'
  const percent = Math.round(result.probability * 1000) / 10

  const barColor =
    percent >= 50
      ? 'bg-red-500'
      : percent >= 35
        ? 'bg-main'
        : 'bg-emerald-500'

  return (
    <div className='bg-second-bg border border-gray-800 rounded-md p-6'>
      {/* Header */}
      <div className='flex items-center justify-between gap-2'>
        <h3 className='text-sm font-bold uppercase tracking-wide text-text-secondary'>
          Prediction Result
        </h3>
        {result.isMock && (
          <span className='border border-main/50 text-main px-2.5 py-0.5 text-[11px] rounded-md'>
            Demo Mode
          </span>
        )}
      </div>

      {/* Status badge */}
      <div
        className={`mt-4 flex items-center gap-3 rounded-md p-4 border ${
          isChurn
            ? 'bg-red-950/40 border-red-500/50 text-red-300'
            : 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
        }`}
      >
        {isChurn ? (
          <ShieldAlert className='w-8 h-8 shrink-0 text-red-400' />
        ) : (
          <ShieldCheck className='w-8 h-8 shrink-0 text-emerald-400' />
        )}
        <div>
          <span className='inline-block bg-bg-main/80 border border-gray-700 px-2.5 py-0.5 text-xs rounded-md text-text-primary'>
            {isChurn ? 'High Churn Risk' : 'Low Churn Risk'}
          </span>
          <p className='mt-1 text-lg font-bold'>
            {isChurn ? 'Likely to Churn' : 'Likely to Stay'}
          </p>
        </div>
      </div>

      {/* Confidence bar */}
      <div className='mt-6'>
        <div className='flex items-baseline justify-between'>
          <span className='text-sm text-text-secondary'>
            Churn Probability
          </span>
          <span className='text-2xl font-bold text-main'>{percent}%</span>
        </div>

        <div className='mt-2 h-3.5 w-full overflow-hidden rounded-md bg-bg-main border border-gray-800'>
          <div
            className={`h-full duration-500 ${barColor}`}
            style={{ width: `${percent}%` }}
            role='progressbar'
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
          />
        </div>

        <div className='mt-1.5 flex justify-between text-[11px] text-text-secondary'>
          <span>0% (Stay)</span>
          <span>50%</span>
          <span>100% (Churn)</span>
        </div>
      </div>

      {/* Note */}
      <div className='mt-6 bg-bg-main border border-gray-800 rounded-md p-4 text-xs leading-relaxed text-text-secondary'>
        {isChurn ? (
          <p>
            <span className='text-main font-semibold'>Suggested Action:</span>{' '}
            Offer a discounted annual plan or proactive support check-in to retain this customer.
          </p>
        ) : (
          <p>
            <span className='text-main font-semibold'>Suggested Action:</span>{' '}
            Customer looks stable. Keep regular engagement and standard loyalty offers.
          </p>
        )}
      </div>
    </div>
  )
}

export default PredictionResult
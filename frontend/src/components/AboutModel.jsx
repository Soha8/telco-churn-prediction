import { Award, BarChart3, Cpu, Database } from 'lucide-react'
import { DATASET_SUMMARY, MODEL_COMPARISON } from '../data/modelMetrics'

function AboutModel() {
  const bestModel = MODEL_COMPARISON.find((m) => m.isBest) || MODEL_COMPARISON[0]
  const formatPct = (val) => `${(val * 100).toFixed(1)}%`

  return (
    <div className='space-y-6'>
      {/* Intro & best model */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <div className='flex flex-wrap items-start justify-between gap-6'>
          <div className='max-w-2xl'>
            <h2 className='text-2xl sm:text-3xl font-bold text-text-primary leading-tight'>
              <span className='text-main'>About</span> the Churn Prediction System
            </h2>
            <p className='mt-3 text-sm leading-relaxed text-text-secondary'>
              This application predicts whether a telecom customer is likely to
              leave the service using <span className='text-text-primary font-semibold'>classical machine learning</span>{' '}
              models trained on the IBM / Kaggle Telco Customer Churn dataset.
              Because churners represent ~26% of records, models are compared
              mainly on <span className='text-main'>F1-Score</span>,{' '}
              <span className='text-main'>Recall</span>, and{' '}
              <span className='text-main'>ROC-AUC</span> alongside Accuracy and Precision.
            </p>
          </div>

          <div className='flex items-center gap-3.5 bg-bg-main border-2 border-main/70 rounded-md px-5 py-4'>
            <Award className='w-8 h-8 shrink-0 text-main' />
            <div>
              <p className='text-xs text-text-secondary'>
                Deployed Best Model
              </p>
              <p className='text-lg font-bold text-text-primary'>
                {bestModel.name}
              </p>
              <p className='text-xs text-main mt-0.5'>
                ROC-AUC: {formatPct(bestModel.rocAuc)} • F1: {formatPct(bestModel.f1)}
              </p>
            </div>
          </div>
        </div>

        {/* Dataset summary */}
        <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {DATASET_SUMMARY.map((item) => (
            <div
              key={item.label}
              className='bg-bg-main border border-gray-800 rounded-md p-4'
            >
              <div className='flex items-center gap-1.5 text-xs text-text-secondary'>
                <Database className='w-3.5 h-3.5 text-main' />
                <span>{item.label}</span>
              </div>
              <p className='mt-1.5 text-sm font-semibold text-text-primary'>
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Metrics table */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <BarChart3 className='w-5 h-5 text-main' />
          <h3 className='text-lg font-bold text-text-primary'>
            Model Performance Comparison <span className='text-main'>(Test Set)</span>
          </h3>
        </div>

        <div className='overflow-x-auto'>
          <table className='w-full min-w-[600px] border-collapse text-left text-sm'>
            <thead>
              <tr className='bg-bg-main border-b border-gray-800 text-xs uppercase tracking-wide text-text-secondary'>
                <th className='px-4 py-3 font-semibold'>Algorithm</th>
                <th className='px-4 py-3 font-semibold'>Accuracy</th>
                <th className='px-4 py-3 font-semibold'>Precision</th>
                <th className='px-4 py-3 font-semibold'>Recall</th>
                <th className='px-4 py-3 font-semibold'>F1-Score</th>
                <th className='px-4 py-3 font-semibold'>ROC-AUC</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-800'>
              {MODEL_COMPARISON.map((model) => (
                <tr
                  key={model.name}
                  className={
                    model.isBest
                      ? 'bg-main/10'
                      : 'hover:bg-bg-main/60 duration-200'
                  }
                >
                  <td className='px-4 py-3.5'>
                    <div className='flex items-center gap-2'>
                      <span className='font-semibold text-text-primary'>
                        {model.name}
                      </span>
                      {model.isBest && (
                        <span className='bg-main text-black px-2 py-0.5 text-[10px] font-bold rounded-md'>
                          Best
                        </span>
                      )}
                    </div>
                    <span className='text-xs text-text-secondary'>{model.type}</span>
                  </td>
                  <td className='px-4 py-3.5 text-text-primary'>{formatPct(model.accuracy)}</td>
                  <td className='px-4 py-3.5 text-text-primary'>{formatPct(model.precision)}</td>
                  <td className='px-4 py-3.5 text-text-primary'>{formatPct(model.recall)}</td>
                  <td className='px-4 py-3.5 text-text-primary'>{formatPct(model.f1)}</td>
                  <td className='px-4 py-3.5 font-bold text-main'>
                    {formatPct(model.rocAuc)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Algorithms cards */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <div className='flex items-center gap-2 mb-4'>
          <Cpu className='w-5 h-5 text-main' />
          <h3 className='text-lg font-bold text-text-primary'>
            Algorithms Evaluated
          </h3>
        </div>

        <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
          {MODEL_COMPARISON.map((model) => (
            <div
              key={model.name}
              className={`bg-bg-main rounded-md p-4 border duration-300 ${
                model.isBest
                  ? 'border-main/70'
                  : 'border-gray-800 hover:border-main/50'
              }`}
            >
              <div className='flex items-center justify-between gap-2'>
                <h4 className='font-bold text-text-primary'>{model.name}</h4>
                <span className='bg-second-bg border border-gray-700 px-2.5 py-0.5 text-xs text-main rounded-md'>
                  {model.type}
                </span>
              </div>
              <p className='mt-2 text-xs leading-relaxed text-text-secondary'>
                {model.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default AboutModel
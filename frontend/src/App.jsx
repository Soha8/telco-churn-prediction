import { useRef, useState } from 'react'
import Navbar from './components/Navbar'
import ChurnForm from './components/ChurnForm'
import PredictionResult from './components/PredictionResult'
import AboutModel from './components/AboutModel'
import { predictChurn } from './services/api'

function App() {
  const [activeTab, setActiveTab] = useState('predict')
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const resultRef = useRef(null)

  const handlePredict = async (payload) => {
    setIsLoading(true)
    setError('')
    try {
      const data = await predictChurn(payload)
      setResult(data)
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }, 100)
    } catch (err) {
      setResult(null)
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex flex-col min-h-screen bg-bg-main text-text-primary'>
      {/* Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main content */}
      <main className='flex-1 w-full max-w-7xl mx-auto px-5 py-10 sm:px-10 lg:px-16'>
        {activeTab === 'predict' ? (
          <div className='grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start'>
            {/* Input form */}
            <div className='lg:col-span-8'>
              <ChurnForm onSubmit={handlePredict} isLoading={isLoading} />
            </div>

            {/* Result card */}
            <div ref={resultRef} className='lg:sticky lg:top-24 lg:col-span-4'>
              <PredictionResult
                result={result}
                isLoading={isLoading}
                error={error}
              />
            </div>
          </div>
        ) : (
          <AboutModel />
        )}
      </main>

      {/* Footer */}
      <footer className='bg-second-bg border-t border-gray-800 py-5 text-center text-xs text-text-secondary'>
        MCS-MLT — <span className='text-main'>Customer Churn</span> Prediction System
      </footer>
    </div>
  )
}

export default App
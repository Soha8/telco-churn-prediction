import { useState } from 'react'
import { AlertCircle, ArrowRight, RotateCcw, UserCheck } from 'lucide-react'
import { FIELD_OPTIONS, INITIAL_FORM_STATE } from '../data/churnFields'
import { buildPredictionPayload, validateChurnForm } from '../utils/validation'

const INTERNET_ADDONS = [
  { name: 'OnlineSecurity', label: 'Online Security' },
  { name: 'OnlineBackup', label: 'Online Backup' },
  { name: 'DeviceProtection', label: 'Device Protection' },
  { name: 'TechSupport', label: 'Tech Support' },
  { name: 'StreamingTV', label: 'Streaming TV' },
  { name: 'StreamingMovies', label: 'Streaming Movies' },
]

const SAMPLE_CUSTOMER = {
  ...INITIAL_FORM_STATE,
  gender: 'Male',
  SeniorCitizen: 0,
  Partner: 'No',
  Dependents: 'No',
  tenure: '4',
  Contract: 'Month-to-month',
  PaperlessBilling: 'Yes',
  PaymentMethod: 'Electronic check',
  MonthlyCharges: '89.50',
  TotalCharges: '358.00',
  PhoneService: 'Yes',
  MultipleLines: 'Yes',
  InternetService: 'Fiber optic',
  OnlineSecurity: 'No',
  OnlineBackup: 'No',
  DeviceProtection: 'No',
  TechSupport: 'No',
  StreamingTV: 'Yes',
  StreamingMovies: 'Yes',
}

function SelectField({ label, name, value, options, onChange, disabled = false }) {
  return (
    <div>
      <label className='block text-sm text-text-secondary mb-1.5'>
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className='w-full bg-bg-main border border-gray-700 text-text-primary text-sm rounded-md px-3 py-2.5 duration-300 focus:outline-none focus:border-main disabled:opacity-50 disabled:cursor-not-allowed'
      >
        {options.map((opt) => {
          const optValue = typeof opt === 'object' ? opt.value : opt
          const optLabel = typeof opt === 'object' ? opt.label : opt
          return (
            <option key={optValue} value={optValue} className='bg-second-bg text-text-primary'>
              {optLabel}
            </option>
          )
        })}
      </select>
    </div>
  )
}

function NumberField({ label, name, value, onChange, error, placeholder, step, min, max }) {
  return (
    <div>
      <label className='block text-sm text-text-secondary mb-1.5'>
        {label} <span className='text-main'>*</span>
      </label>
      <input
        type='number'
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        step={step}
        min={min}
        max={max}
        className={`w-full bg-bg-main border text-text-primary text-sm rounded-md px-3 py-2.5 duration-300 focus:outline-none ${
          error
            ? 'border-red-500 focus:border-red-400'
            : 'border-gray-700 focus:border-main'
        }`}
      />
      {error && <p className='mt-1.5 text-xs text-red-400'>{error}</p>}
    </div>
  )
}

function ChurnForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    const updated = { ...formData, [name]: value }

    // Keep phone and internet add-on values consistent with dataset rules
    if (name === 'PhoneService') {
      updated.MultipleLines = value === 'No' ? 'No phone service' : 'No'
    }
    if (name === 'InternetService') {
      const addonVal = value === 'No' ? 'No internet service' : 'No'
      INTERNET_ADDONS.forEach(({ name: addonName }) => {
        updated[addonName] = addonVal
      })
    }

    setFormData(updated)

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateChurnForm(formData)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    const payload = buildPredictionPayload(formData)
    onSubmit(payload)
  }

  const handleReset = () => {
    setFormData(INITIAL_FORM_STATE)
    setErrors({})
  }

  const handleFillSample = () => {
    setFormData(SAMPLE_CUSTOMER)
    setErrors({})
  }

  const hasErrors = Object.values(errors).some(Boolean)

  return (
    <form onSubmit={handleSubmit} noValidate className='space-y-6'>
      {/* Form header */}
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <div>
          <h2 className='text-2xl sm:text-3xl font-bold text-text-primary leading-tight'>
            <span className='text-main'>Customer</span> Churn Prediction
          </h2>
          <p className='text-sm text-text-secondary mt-1'>
            Enter customer details below to estimate churn probability.
          </p>
        </div>

        {/* Quick actions */}
        <div className='flex items-center gap-2'>
          <button
            type='button'
            onClick={handleFillSample}
            className='flex items-center gap-1.5 border border-main/60 text-main px-3 py-1.5 text-xs rounded-md duration-300 hover:bg-main hover:text-black cursor-pointer'
          >
            <UserCheck className='w-3.5 h-3.5' />
            Fill Sample
          </button>
          <button
            type='button'
            onClick={handleReset}
            className='flex items-center gap-1.5 border border-gray-700 text-text-secondary px-3 py-1.5 text-xs rounded-md duration-300 hover:border-main hover:text-main cursor-pointer'
          >
            <RotateCcw className='w-3.5 h-3.5' />
            Reset
          </button>
        </div>
      </div>

      {/* Validation alert */}
      {hasErrors && (
        <div className='flex items-start gap-2.5 bg-red-950/50 border border-red-500/60 text-red-300 p-4 rounded-md text-sm'>
          <AlertCircle className='w-4 h-4 mt-0.5 shrink-0 text-red-400' />
          <span>Please fix the highlighted fields below before predicting.</span>
        </div>
      )}

      {/* Account & Demographics */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <h3 className='text-base font-bold text-main mb-4'>
          1. Account &amp; Demographics
        </h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <SelectField
            label='Gender'
            name='gender'
            value={formData.gender}
            options={FIELD_OPTIONS.gender}
            onChange={handleChange}
          />
          <SelectField
            label='Senior Citizen'
            name='SeniorCitizen'
            value={formData.SeniorCitizen}
            options={FIELD_OPTIONS.SeniorCitizen}
            onChange={handleChange}
          />
          <SelectField
            label='Partner'
            name='Partner'
            value={formData.Partner}
            options={FIELD_OPTIONS.yesNo}
            onChange={handleChange}
          />
          <SelectField
            label='Dependents'
            name='Dependents'
            value={formData.Dependents}
            options={FIELD_OPTIONS.yesNo}
            onChange={handleChange}
          />
          <NumberField
            label='Tenure (Months)'
            name='tenure'
            value={formData.tenure}
            onChange={handleChange}
            error={errors.tenure}
            placeholder='e.g., 12'
            min='0'
            max='100'
          />
        </div>
      </section>

      {/* Contract & Billing */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <h3 className='text-base font-bold text-main mb-4'>
          2. Contract &amp; Billing
        </h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <SelectField
            label='Contract Type'
            name='Contract'
            value={formData.Contract}
            options={FIELD_OPTIONS.Contract}
            onChange={handleChange}
          />
          <SelectField
            label='Paperless Billing'
            name='PaperlessBilling'
            value={formData.PaperlessBilling}
            options={FIELD_OPTIONS.yesNo}
            onChange={handleChange}
          />
          <SelectField
            label='Payment Method'
            name='PaymentMethod'
            value={formData.PaymentMethod}
            options={FIELD_OPTIONS.PaymentMethod}
            onChange={handleChange}
          />
          <NumberField
            label='Monthly Charges ($)'
            name='MonthlyCharges'
            value={formData.MonthlyCharges}
            onChange={handleChange}
            error={errors.MonthlyCharges}
            placeholder='e.g., 75.50'
            step='0.01'
          />
          <NumberField
            label='Total Charges ($)'
            name='TotalCharges'
            value={formData.TotalCharges}
            onChange={handleChange}
            error={errors.TotalCharges}
            placeholder='e.g., 906.00'
            step='0.01'
          />
        </div>
      </section>

      {/* Subscribed Services */}
      <section className='bg-second-bg border border-gray-800 rounded-md p-6'>
        <h3 className='text-base font-bold text-main mb-4'>
          3. Subscribed Services
        </h3>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          <SelectField
            label='Phone Service'
            name='PhoneService'
            value={formData.PhoneService}
            options={FIELD_OPTIONS.yesNo}
            onChange={handleChange}
          />
          <SelectField
            label='Multiple Lines'
            name='MultipleLines'
            value={formData.MultipleLines}
            options={FIELD_OPTIONS.MultipleLines}
            onChange={handleChange}
            disabled={formData.PhoneService === 'No'}
          />
          <SelectField
            label='Internet Service'
            name='InternetService'
            value={formData.InternetService}
            options={FIELD_OPTIONS.InternetService}
            onChange={handleChange}
          />
          {INTERNET_ADDONS.map(({ name, label }) => (
            <SelectField
              key={name}
              label={label}
              name={name}
              value={formData[name]}
              options={FIELD_OPTIONS.internetAddon}
              onChange={handleChange}
              disabled={formData.InternetService === 'No'}
            />
          ))}
        </div>
      </section>

      {/* Submit button */}
      <div className='flex justify-end'>
        <button
          type='submit'
          disabled={isLoading}
          className='flex items-center justify-center gap-2 w-full sm:w-auto bg-main border-main border-2 text-black font-semibold py-2.5 px-7 rounded-md duration-300 hover:bg-transparent hover:text-main disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'
        >
          <span>{isLoading ? 'Predicting...' : 'Predict Churn'}</span>
          <ArrowRight className='w-4 h-4' />
        </button>
      </div>
    </form>
  )
}

export default ChurnForm
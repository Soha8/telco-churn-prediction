import { BarChart2, Info } from 'lucide-react'

function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: 'predict', label: 'Predict', icon: BarChart2 },
    { id: 'about', label: 'About / Model Info', icon: Info },
  ]

  return (
    <header className='sticky top-0 z-20 bg-second-bg/95 border-b border-gray-800 backdrop-blur'>
      <div className='max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10 lg:px-16'>
        {/* Brand title */}
        <div
          onClick={() => setActiveTab('predict')}
          className='cursor-pointer'
        >
          <h1 className='text-xl sm:text-2xl font-bold text-text-primary leading-tight'>
            <span className='text-main'>C</span>hurn Predictor.
          </h1>
          <p className='text-xs text-text-secondary'>
            Telco Customer Retention ML
          </p>
        </div>

        {/* Navigation links */}
        <nav className='flex items-center gap-2'>
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id
            return (
              <button
                key={id}
                type='button'
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-4 py-2 text-sm rounded-md border-2 duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-main border-main text-black font-semibold'
                    : 'bg-transparent border-gray-700 text-text-secondary hover:border-main hover:text-main'
                }`}
              >
                <Icon className='w-4 h-4' />
                <span>{label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
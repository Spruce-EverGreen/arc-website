import './App.css'

function App() {
  const products = [
    {
      name: 'Service Calculator',
      description: 'Generate professional quotes instantly. Perfect for contractors, consultants, and service businesses.',
      status: 'Live',
      link: '/calculator'
    },
    {
      name: 'Invoice Builder',
      description: 'Create and send beautiful invoices. Track payments and manage your cash flow.',
      status: 'Coming Soon',
      link: null
    },
    {
      name: 'Time Tracker',
      description: 'Track billable hours effortlessly. Sync with your invoices automatically.',
      status: 'Coming Soon',
      link: null
    },
    {
      name: 'Client Portal',
      description: 'Give your clients a professional portal to view quotes, invoices, and project status.',
      status: 'Coming Soon',
      link: null
    }
  ]

  return (
    <div className="min-h-screen">
      <div className="arc-bg" />
      <div className="grid-pattern" />
      
      <div className="content-wrapper">
        {/* Navigation */}
        <nav className="flex items-center justify-between p-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="ARC Labs" className="w-10 h-10" />
            <span className="text-xl font-bold">ARC LABS</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#products" className="text-muted hover:text-white transition">Products</a>
            <a href="#about" className="text-muted hover:text-white transition">About</a>
            <a href="/calculator" className="btn-arc">
              Try Calculator
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section className="px-6 py-24 max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 rounded-full border border-[var(--glass-border)] text-sm text-arc mb-6">
              🚀 Now in Beta
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="gradient-text">Business tools</span>
              <br />
              built for builders.
            </h1>
            <p className="text-xl text-muted mb-8 max-w-xl">
              ARC Suite gives small businesses the same powerful tools the big guys use — 
              without the enterprise price tag or complexity.
            </p>
            <div className="flex gap-4">
              <a href="/calculator" className="btn-arc">
                Get Started Free
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#products" className="btn-glass">
                View Products
              </a>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="px-6 py-24 max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">The ARC Suite</h2>
          <p className="text-muted mb-12 max-w-xl">
            Everything you need to run your service business — from first quote to final payment.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            {products.map((product, i) => (
              <div key={i} className="glass-card group">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold">{product.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    product.status === 'Live' 
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-white/5 text-muted border border-white/10'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <p className="text-muted mb-6">{product.description}</p>
                {product.link ? (
                  <a href={product.link} className="text-arc hover:underline inline-flex items-center gap-2">
                    Launch App
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                ) : (
                  <span className="text-muted text-sm">Coming soon</span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="px-6 py-24 max-w-7xl mx-auto">
          <div className="glass-card max-w-3xl mx-auto text-center">
            <img src="/logo.png" alt="ARC Labs" className="w-16 h-16 mx-auto mb-6 animate-float" />
            <h2 className="text-3xl font-bold mb-4">Built in Miami 🌴</h2>
            <p className="text-muted mb-6">
              ARC Labs builds software that helps small businesses compete. 
              We believe powerful tools shouldn't require a corporate budget.
            </p>
            <p className="text-sm text-muted">EST 2026</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-12 border-t border-[var(--glass-border)]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="ARC Labs" className="w-6 h-6" />
              <span className="text-sm text-muted">© 2026 ARC Labs. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted">
              <a href="#" className="hover:text-white transition">Twitter</a>
              <a href="#" className="hover:text-white transition">GitHub</a>
              <a href="#" className="hover:text-white transition">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App

import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Solution from './components/Solution'
import FieldEvidence from './components/FieldEvidence'
import Users from './components/Users'
import Impact from './components/Impact'
import Funding from './components/Funding'
import Footer from './components/Footer'

export default function App() {
  return (
    <div
      className="min-h-screen bg-white tracking-[-0.02em]"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <FieldEvidence />
        <Users />
        <Impact />
        <Funding />
      </main>
      <Footer />
    </div>
  )
}

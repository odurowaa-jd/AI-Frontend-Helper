import { FiZap, FiLayers, FiCpu } from "react-icons/fi"

function FeatureCards() {
  return (
    <section className="features">

      <div className="feature-card">
        <FiZap className="icon" />
        <h3>Fast UI Generation</h3>
        <p>Generate modern UI layouts instantly with AI suggestions.</p>
      </div>

      <div className="feature-card">
        <FiLayers className="icon" />
        <h3>Smart Design System</h3>
        <p>Consistent, scalable design ideas for better UI structure.</p>
      </div>

      <div className="feature-card">
        <FiCpu className="icon" />
        <h3>AI Workflow Boost</h3>
        <p>Speed up development with intelligent frontend assistance.</p>
      </div>

    </section>
  )
}

export default FeatureCards
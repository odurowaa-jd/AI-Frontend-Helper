

function Hero() {

   const userName = "Jessica"

  return (
    <section className="hero">

      <div className="hero-text">

         <h2 className="welcome-text">
             Welcome, {userName} 👋
         </h2>

        <h1>Build Smarter Frontends with AI</h1>

        <p>
          Generate modern UI ideas and improve your workflow.
        </p>

        <button>Generate UI</button>

      </div>

      <div className="hero-image">
     <img src="/steve-a-johnson-image.jpg" />
      </div>

    </section>
  )
}

export default Hero
import { portfolio } from './data/portfolio'

const container = 'mx-auto w-full max-w-6xl px-6 sm:px-10'

function Arrow() {
  return <span aria-hidden="true">↗</span>
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className={container}>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-5 border-b border-stone-300 py-7">
          <a href="#home" aria-label={portfolio.name + ' home'} className="text-xl font-bold tracking-tight">{portfolio.initials}<span className="text-emerald-700">.</span></a>
          <div className="flex gap-5 text-sm font-medium sm:gap-9">
            <a className="nav-link" href="#about">About</a>
            <a className="nav-link" href="#projects">Projects</a>
            <a className="nav-link" href="#contact">Contact <Arrow /></a>
          </div>
        </nav>
      </header>
      <main id="main">
        <section id="home" className={container + ' grid items-center gap-12 py-20 md:grid-cols-[1.5fr_1fr] md:py-28'}>
          <div>
            <p className="eyebrow mb-6">{portfolio.role}</p>
            <h1 className="max-w-3xl text-5xl leading-[1.06] font-medium tracking-[-0.055em] sm:text-6xl lg:text-7xl">{portfolio.headline}</h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone-600">Hi, I’m {portfolio.name}. {portfolio.introduction}</p>
            <a href="#projects" className="button mt-9 inline-flex items-center gap-7">Explore my work <span aria-hidden="true">↓</span></a>
          </div>
          <div aria-hidden="true" className="relative mx-auto flex aspect-square w-full max-w-80 items-center justify-center rounded-full bg-[#e2e8da]">
            <div className="absolute inset-7 rounded-full border border-emerald-900/20" />
            <div className="absolute inset-14 rounded-full border border-emerald-900/20" />
            <span className="text-[9rem] leading-none text-emerald-900">✳</span>
            <span className="absolute right-0 bottom-6 rounded-full border border-stone-300 bg-[#f5f4ef] px-5 py-3 text-xs tracking-widest uppercase">Always exploring</span>
          </div>
        </section>
        <section id="about" className={container + ' border-t border-stone-300 py-16 md:py-20'}>
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div><p className="eyebrow">01 / A little context</p><h2 className="mt-4 text-3xl font-medium tracking-tight">A bit about me.</h2></div>
            <div><p className="max-w-2xl text-lg leading-relaxed text-stone-600">{portfolio.about}</p><ul aria-label="Skills" className="mt-7 flex flex-wrap gap-2">{portfolio.skills.map(skill => <li key={skill} className="rounded-full border border-stone-300 px-4 py-2 text-sm">{skill}</li>)}</ul></div>
          </div>
        </section>
        <section id="projects" className={container + ' border-t border-stone-300 py-16 md:py-20'}>
          <p className="eyebrow">02 / Selected work</p>
          <h2 className="mt-4 mb-9 text-3xl font-medium tracking-tight sm:text-4xl">Ideas brought to life.</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {portfolio.projects.map(project => <article key={project.title}>
              <div aria-hidden="true" className={'project-art ' + project.accent}><span className="project-shape" /><span className="absolute top-5 left-5 text-xs tracking-widest">{project.mark} / EXPLORATION</span><span className="absolute right-5 bottom-3 text-6xl font-light">✳</span></div>
              <p className="eyebrow mt-6 mb-2">{project.category}</p>
              <h3 className="text-xl font-medium tracking-tight">{project.url ? <a className="nav-link" href={project.url} target="_blank" rel="noreferrer">{project.title} <Arrow /></a> : project.title}</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{project.description}</p>
              <ul aria-label="Project technologies" className="mt-4 flex flex-wrap gap-3 text-xs text-stone-600">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
            </article>)}
          </div>
        </section>
        <section id="contact" className={container + ' py-8 pb-20'}>
          <div className="rounded-3xl bg-[#e2e8da] px-7 py-12 sm:px-12 sm:py-16">
            <p className="eyebrow">03 / Say hello</p>
            <h2 className="mt-4 max-w-xl text-4xl leading-tight font-medium tracking-tight sm:text-5xl">Good things start with a conversation.</h2>
            <p className="mt-5 max-w-lg leading-relaxed text-stone-600">Have an idea, a question, or something interesting to share? I’d love to hear from you.</p>
            {portfolio.email ? <a className="button mt-7 inline-flex items-center gap-8" href={'mailto:' + portfolio.email}>Get in touch <Arrow /></a> : <p className="mt-7 text-sm text-stone-700">Contact details coming soon.</p>}
            {portfolio.socials.length > 0 && <div className="mt-7 flex flex-wrap gap-6">{portfolio.socials.map(social => <a className="nav-link text-sm" key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label} <Arrow /></a>)}</div>}
          </div>
        </section>
      </main>
      <footer className={container + ' flex flex-wrap justify-between gap-4 border-t border-stone-300 py-7 text-xs text-stone-600'}><p>© {new Date().getFullYear()} {portfolio.name}</p><a className="nav-link" href="#home">Back to top ↑</a></footer>
    </>
  )
}

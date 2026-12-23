import { useRef, useState } from 'react'
import assets from '../assets/design-assets.json'
import { CallToAction } from './Shared'
import { initials, members, slug } from '../members'

const a = assets['1:424']
// Sanjana is featured first; clicking any card below shows that member here.
const firstFeatured = 'Sanjana Hegde'
const stories = [
  ...members.filter((member) => member.name !== firstFeatured),
  members.find((member) => member.name === firstFeatured),
]
const spaces = [
  [
    'Free Weight Zone',
    'Adjustable benches and a full dumbbell rack',
    '/photos/gym-free-weights.jpg',
  ],
  [
    'Strength Rigs',
    'Power racks with Olympic bumper plates',
    '/photos/gym-power-racks.jpg',
  ],
  [
    'Training Floor',
    'Open, naturally lit floor surrounded by greenery',
    '/photos/gym-training-floor.jpg',
  ],
]

export default function TestimonialsPage() {
  // A link like #testimonials/ankit-yadav (from the home page) opens that story
  const [featuredName, setFeaturedName] = useState(() => {
    const fromLink = window.location.hash.split('/')[1]
    return (
      members.find((member) => slug(member.name) === fromLink)?.name ||
      firstFeatured
    )
  })
  const featuredRef = useRef(null)
  const featured = members.find((member) => member.name === featuredName)
  function showStory(name) {
    setFeaturedName(name)
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)')
      .matches
    featuredRef.current?.scrollIntoView({
      behavior: smooth ? 'smooth' : 'auto',
      block: 'start',
    })
  }
  return (
    <main>
      <section className="page-intro container">
        <h1>
          From The Infitnity
          <br />
          <span>Community</span>
        </h1>
        <p>
          Honest experiences from people who chose structured guidance and
          discovered what real, sustainable progress feels like.
        </p>
      </section>
      <section
        className="container featured-story"
        aria-label="Featured transformation"
        aria-live="polite"
        ref={featuredRef}
        id={slug(featured.name)}
        key={featured.name}
      >
        <img src={featured.image} alt={`${featured.name} training at Infitnity`} />
        <div className="featured-story__body">
          <span className="eyebrow">Featured Transformation</span>
          <blockquote>“{featured.story || featured.quote}”</blockquote>
          <div className="featured-story__meta">
            <div className="member">
              <img src={featured.image} alt="" />
              <div>
                <strong>{featured.name}</strong>
                <small>{featured.role}</small>
              </div>
            </div>
            <div>
              <small>Result</small>
              <strong>{featured.result}</strong>
            </div>
            <div>
              <small>Coach</small>
              <strong>{featured.coach}</strong>
            </div>
          </div>
        </div>
      </section>
      <section className="container story-section">
        <span className="eyebrow">More Stories. More Progress</span>
        <h2>Join the hundreds of members</h2>
        <div className="story-grid">
          {stories.map(({ name, role, quote, image }) => (
            <article
              className={`story-card${name === featuredName ? ' is-active' : ''}`}
              key={name}
            >
              <img className="story-quote" src={a.imgVector} alt="" />
              <blockquote>{quote}</blockquote>
              <div className="member">
                {image ? (
                  <img src={image} alt="" loading="lazy" />
                ) : (
                  <span className="member__initials" aria-hidden="true">
                    {initials(name)}
                  </span>
                )}
                <div>
                  <h3>{name}</h3>
                  <small>{role}</small>
                </div>
              </div>
              <button
                className="story-card__open"
                onClick={() => showStory(name)}
                aria-label={`Read ${name}’s full story`}
              >
                {name === featuredName ? 'Showing above' : 'Read full story'}
                <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </section>
      <section className="container journey-section">
        <span className="eyebrow">Inside Infitnity</span>
        <h2>Step Into Our Space</h2>
        <div className="journey-grid">
          {spaces.map(([name, description, image]) => (
            <article key={name}>
              <div className="journey-thumbnail">
                <img src={image} alt={`Infitnity ${name}`} loading="lazy" />
              </div>
              <h3>{name}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
      <CallToAction title="Ready to Rewrite Your Fitness Story?">
        Take the first step towards a stronger, pain-free future. Consult with
        our master trainers today.
      </CallToAction>
    </main>
  )
}

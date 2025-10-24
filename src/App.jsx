import EmblaCarousel from './EmblaCarousel.jsx'

const OPTIONS = { slidesToScroll: 'auto' }
const SLIDE_COUNT = 10
const SLIDES = Array.from(Array(SLIDE_COUNT).keys())

const App = () => (
  <div className="p-8">
    <EmblaCarousel slides={SLIDES} options={OPTIONS} />
  </div>
)

export default App

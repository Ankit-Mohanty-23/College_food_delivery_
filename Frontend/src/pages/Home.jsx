import Hero from '../components/Hero'
import MenuGrid from '../components/MenuGrid'

export default function Home() {
  return (
    <>
      <Hero />
      <div id="menu" className="scroll-mt-40 md:scroll-mt-10">
        <MenuGrid />
      </div>
    </>
  )
}

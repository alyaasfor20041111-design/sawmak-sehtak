import Logo from '../components/Logo'

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center p-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="grid size-32 place-items-center rounded-[2rem] bg-wine">
          <Logo size={100} gold />
        </div>
        <h1 className="font-display text-4xl leading-normal">صومك صحتك</h1>
        <p className="text-lg text-muted">صيامك المتقطع، بالعربي</p>
      </div>
    </main>
  )
}

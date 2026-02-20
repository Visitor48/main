export default function Home() {
  return <section className='grid gap-6'><div className='noir-card'><h1 className='text-5xl text-brass font-semibold'>IRONLANDS RP</h1><p className='mt-4'>Нуарный мегаполис 1930-х: фракции, интриги и арт-деко.</p></div><div className='grid md:grid-cols-3 gap-4'>{['Слайд 1','Слайд 2','Слайд 3'].map(s=><div key={s} className='noir-card h-40'>{s}</div>)}</div></section>;
}

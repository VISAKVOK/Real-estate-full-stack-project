import cardHouse from '../../../../public/images/cardHouse.avif'
import Image from 'next/image'
import Button from '../button/Button'

export default function CardProperties() {
  return (
    <div className="w-96 mt-10 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <Image
        className="mb-4 aspect-[4/3] w-full rounded-xl object-cover"
        src={cardHouse}
        alt="The Glasshouse Pavilion"/>

      <h4 className="text-sm     font-medium tracking-wider text-neutral-500 uppercase">
        West Lake Hills, Austin, TX
      </h4>
      <h3 className="mt-1 text-xl font-semibold text-neutral-900">
        The Glasshouse Pavilion
      </h3>

      <section className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3 text-lg text-neutral-600">
        <h5>
          <span className="font-semibold text-neutral-900">4</span> Beds
        </h5>
        <h5>
          <span className="font-semibold text-neutral-900">3</span> Bathrooms
        </h5>
        <h5>
          <span className="font-semibold text-neutral-900">324</span>m<sup>2</sup>
        </h5>
      </section>

      <button className='text-center py-2 w-full rounded-md my-4 place-items-center border '>
        View detail 
      </button>
    </div>
  )
}
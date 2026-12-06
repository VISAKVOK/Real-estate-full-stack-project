import Button from "./button/Button";
import Form from "./Form";

export default function Banner() {
  return (
    <div className="bg-blue-900 min-h-screen">

      <section className="px-16 py-20 ">

        <h2 className="text-6xl text-gray-200 font-bold">Find Your Dream Property with <br/><span className="text-6xl font-bold text-yellow-500">Confidence.</span></h2>
        <p className="text-2xl mt-10 text-gray-200 ">Harness data-driven machine learning models to assess accurate market values, <br/> explore premium listings, and make informed real estate investments across major metropolitan areas.</p>
       
        <section className="flex gap-5 mt-12">
            <Button size={{width: 200, height: 50}}>
              Estimate Property Price
            </Button>

            <Button size={{width: 150, height: 50}}>
                Explore Listings
            </Button>
        </section>

        <Form/>
      </section>
      
    </div>
  )
}


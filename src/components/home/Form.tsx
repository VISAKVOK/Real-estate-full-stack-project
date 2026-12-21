import Button from "./button/Button";

export default function Form() {
  return (
    <form
      className=" flex place-content-center gap-7 rounded-lg bg-gray-100 border-black mt-16 my-10 w-auto h-auto py-10"
      action=""
    >
      <div>
        <label className="text-lg" htmlFor="location">
          Location
        </label>
        <br />
        <input
          className="rounded-sm border px-3 py-2 w-xl mt-1 "
          id="location"
          type="text"
          placeholder="Phnom Penh, Russey keo, Russey keo"
        />
      </div>

      <div>
        <label className="text-lg" htmlFor="propertyTypes">
          property Types
        </label>
        <br />
        <input
          className="rounded-sm border px-3 py-2 w-md mt-1 "
          id="propertyTypes"
          type="text"
          placeholder=""
        />
      </div>

      <div>
        <label className="text-lg" htmlFor="priceRange">
          Price Range
        </label>
        <br />
        <input
          className="rounded-sm border px-3 py-2 mt-1 "
          id="priceRange"
          type="text"
          placeholder="Price Range"
        />
      </div>

      <div className="shrink-0 flex mt-6">
        <Button size={{ width: 120, height: 50 }}>Search</Button>
      </div>
    </form>
  );
}

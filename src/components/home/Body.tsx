import CardProperties from "./card/CardProperties";

export default function Body() {
  return (
    <div className="m-20">
      <h2 className="text-4xl text-shadow-black font-bold">
        Featured Premium Listings
      </h2>
      <p className="text-xl mt-5 ">
        Explore architectural landmarks and residences with <br /> clear listing
        and valuation information.
      </p>

      <CardProperties />
    </div>
  );
}

export default function Privacy() {
  return (
    <main className="page-container py-16">
      <article className="prose mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold">Privacy policy</h1>
        <p className="mt-5 leading-7 text-slate-600">
          EstateValue stores account, property, favorite, inquiry, and valuation
          data required to provide the service. Authentication uses secure
          session cookies; credentials are never stored in browser local
          storage.
        </p>
        <h2 className="mt-8 text-2xl font-bold">Your information</h2>
        <p className="mt-3 leading-7 text-slate-600">
          You may update your profile and request deletion of your account data.
          Uploaded images are stored through Laravel storage in local
          development.
        </p>
      </article>
    </main>
  );
}

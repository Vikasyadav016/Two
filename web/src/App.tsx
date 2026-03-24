const App = () => {
  return (
    <main className="min-h-screen bg-sky-50 text-slate-900 p-4">
      <section className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-3xl font-bold text-emerald-700 mb-4">
          Farmer Decision Intelligence System (FDIS)
        </h1>
        <p className="mb-4">
          Welcome to FDIS web portal. Build and extend this dashboard for crop advisories,
          weather intelligence, market price tracking, and disease diagnostics.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold">Crop Doctor</h2>
            <p>Upload images, detect disease and view treatments.</p>
          </div>
          <div className="p-4 border rounded-lg">
            <h2 className="font-semibold">Smart Advisory</h2>
            <p>Personalized recommendations with weather and farm profile data.</p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default App;

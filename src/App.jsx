import "./App.css";

function App() {
  return (
    <>
      <section className="h-screen w-screen bg-[#F3EAE3] flex items-center justify-center ">
        <div className="h-[750px] w-[350px] md:h-[450px] md:w-[600px] rounded-2xl bg-white md:flex ">
          <div className="h-[49%] w-full md:h-full md:w-[49%] rounded-t-2xl overflow-hidden md:rounded-t-none md:rounded-l-2xl ">
            <img
              src="image-product-mobile.jpg"
              alt="mobile-image"
              className="md:hidden object-cover"
            />
            <img
              src="image-product-desktop.jpg"
              alt=""
              className="hidden md:block md:h-full object-cover"
            />
          </div>

          <div className="h-[51%] w-full md:h-full md:w-[51%] rounded-b-2xl md:rounded-b-none md:rounded-r-2xl box-border px-6 md:p-6 ">
            <h1 className="tracking-[6px] text-gray-500 mb-4 ">PERFUME</h1>
            <p className="text-black font-bold text-4xl mb-4 ">
              Gabrielle Essence Eau De Parfum
            </p>
            <p className="text-gray-500 text-lg mb-4 ">
              A floral, solar and voluptuous interpretation composed by Olivier
              Polge, Perfumer-Creator for the House of CHANEL.
            </p>
            <div className="h-8 mb-4 flex items-center">
              <span className="text-[32px] font-bold text-[#378367] mr-4 ">$149.99</span>
              <span className="text-gray-500"><del>$169.99</del></span>
            </div>
            <button className="w-full h-[45px] bg-[#3D8168] hover:bg-[#1B4031] text-white font-bold text-lg rounded-xl flex items-center justify-center gap-3 ">
              <img src="icon-cart.svg" alt="" />
              <a href="https://github.com/fatintawsifhoque" className="relative">Add to Cart</a></button>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;

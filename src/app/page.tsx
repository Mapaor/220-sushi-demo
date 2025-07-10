// app/page.tsx
'use client'

import Image from 'next/image'

export default function Home() {
  return (
    <div className="container">
      <header className="bg-black text-white sticky top-0 z-10 grid grid-cols-2 h-14">
        <div className="flex items-center pl-8 gap-4">
          <Image src="/umi-sushi.png" alt="logo" width={32} height={32} />
          <span className="text-lg">Umi Sushi</span>
        </div>
        <nav className="hidden md:flex items-center justify-end pr-8">
          <ul className="flex gap-4">
            <li><a href="#home" className="text-white">Home</a></li>
            <li><a href="#menu" className="text-white">Menu</a></li>
            <li><a href="#about" className="text-white">About</a></li>
            <li><a href="#events" className="text-white">Events</a></li>
            <li><a href="#location" className="text-white">Location</a></li>
          </ul>
        </nav>
        {/* Hamburger menu visible on small screens */}
        <div className="md:hidden flex items-center justify-end pr-4">
          {/* Aquí pots afegir el drawer com a component separat si vols */}
        </div>
      </header>

      <section id="home" className="relative flex items-center justify-center text-white h-[calc(100vh-3.5em)] bg-cover bg-center" style={{ backgroundImage: "url('/sushi-bg.jpg')" }}>
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        <div className="relative text-center">
          <h1 className="text-5xl font-semibold tracking-widest">Umi Sushi</h1>
          <p className="text-2xl mt-4">Japanese traditional restaurant in Vancouver</p>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="bg-gray-100 py-16">
        <h2 className="text-3xl text-center tracking-widest mb-12">Menu</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {/* Omakase */}
          <div className="bg-white shadow-md p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Omakase</h3>
            <p className="text-sm text-gray-700 mb-4">
              Enjoy the chef’s selection with the freshest ingredients.
            </p>
            <p className="text-lg font-bold">$120 / person</p>
          </div>
          {/* Lunch Special */}
          <div className="bg-white shadow-md p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Lunch Special</h3>
            <p className="text-sm text-gray-700 mb-4">
              A casual course of sushi with seasonal soup and dessert.
            </p>
            <p className="text-lg font-bold">$40 / person</p>
          </div>
          {/* Vegetarian Option */}
          <div className="bg-white shadow-md p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Vegetarian Option</h3>
            <p className="text-sm text-gray-700 mb-4">
              A beautifully balanced selection of vegetables and rice-based dishes.
            </p>
            <p className="text-lg font-bold">$35 / person</p>
          </div>
        </div>
      </section>


                {/* About Section */}
          <section id="about" className="bg-white py-16">
            <h2 className="text-3xl text-center tracking-widest mb-12">About</h2>
            <div className="max-w-4xl mx-auto px-4 text-gray-800 text-center space-y-4">
              <p>
                Umi Sushi is more than just a place to eat — it’s an experience. Our chefs
                dedicate their lives to mastering the art of sushi. With every dish, we aim
                to tell a story of tradition, precision, and innovation.
              </p>
              <p>
                Whether you are a sushi aficionado or trying it for the first time, we
                invite you to immerse yourself in a culinary journey like no other.
              </p>
            </div>
          </section>


          {/* Events Section */}
          <section id="events" className="bg-white py-16">
            <h2 className="text-3xl text-center tracking-widest mb-12">Events</h2>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
              {/* Event 1 */}
              <div className="bg-white shadow-md">
                <Image
                  src="/sushi-preparation.jpg"
                  alt="Preparation of sushi"
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">Preparation Workshop</h3>
                  <p className="text-sm text-gray-700">
                    In this unique event, we are going to learn how to choose the
                    freshest ingredients, how to cut the fish, and how to season it best.
                  </p>
                </div>
              </div>
              {/* Event 2 */}
              <div className="bg-white shadow-md">
                <Image
                  src="/plating.jpg"
                  alt="Plating of sushi"
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">Plating Workshop</h3>
                  <p className="text-sm text-gray-700">
                    Learn how to plate your dish beautifully:
                    <br />- What plate to use<br />- How to arrange food<br />- Create a cultural experience.
                  </p>
                </div>
              </div>
              {/* Event 3 */}
              <div className="bg-white shadow-md">
                <Image
                  src="/Serving.jpg"
                  alt="Serving the sushi"
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">Serving Workshop</h3>
                  <p className="text-sm text-gray-700">
                    Learn how to serve in a way that honors Japanese traditions and creates an inviting environment.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Location Section */}
          <section id="location" className="bg-gray-100 py-16">
            <h2 className="text-3xl text-center tracking-widest mb-12">Location</h2>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 px-4">
              <div className="aspect-w-16 aspect-h-9">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2602.7583507082445!2d-123.12211528467954!3d49.28097597881311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5486717fb6b39997%3A0x76ae673edebc6904!2s816%20Granville%20St%2C%20Vancouver%2C%20BC%20V6Z%201K3!5e0!3m2!1sen!2sca!4v1567143854069!5m2!1sen!2sca"
                  className="w-full h-full"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
              <div className="space-y-4 text-sm text-gray-800">
                <div>
                  <h3 className="font-semibold">Hours</h3>
                  <p>10:30 am – 1:00 pm (L.O 12:30 pm)</p>
                  <p>6:30 pm – 11:00 pm (L.O 10:30 pm)</p>
                </div>
                <div>
                  <h3 className="font-semibold">Regular Holiday</h3>
                  <p>
                    Tuesday<br />
                    Six days a week<br />
                    Closed during New Year and end of year<br />
                    Exact dates will be advised
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Seats</h3>
                  <p>Counter: 11 seats</p>
                  <p>2 private rooms (2–5 people each)</p>
                </div>
                <div>
                  <h3 className="font-semibold">Address</h3>
                  <p>811 Granville St, Vancouver, BC, V6Z 1K3</p>
                </div>
                <div>
                  <h3 className="font-semibold">Access</h3>
                  <p>
                    3 min walk from Granville Station or Vancouver City Centre Station
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="bg-black text-white py-6 text-center">
            <p>&copy; 2019 Umi Sushi. All rights reserved.</p>
          </footer>
    </div>
  );
}

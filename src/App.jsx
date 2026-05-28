import logo from "./assets/logo.jpg";
import transparentLogo from "./assets/bodyshape-transparent.png";
import reformerLogo from "./assets/reformer.png";

export default function App() {

  return (

    <div className="bg-black text-white min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">

        <div className="absolute inset-0">

          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1800&auto=format&fit=crop"
            alt="Gym"
            className="w-full h-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-black/40" />

        </div>

        {/* HEADER */}
        <header className="relative z-20 border-b border-zinc-800">

          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

            <img
              src={logo}
              alt="Bodyshape Gym"
              className="w-20 h-20 rounded-full object-cover"
            />

            <nav className="hidden lg:flex items-center gap-10 uppercase font-bold tracking-wide text-zinc-300">

              <a href="#memberships" className="hover:text-orange-500">
                Memberships
              </a>

              <a href="#pilates" className="hover:text-lime-400">
                Pilates
              </a>

              <a href="#contact" className="hover:text-orange-500">
                Contact
              </a>

            </nav>

          </div>

        </header>

        {/* HERO CONTENT */}
        <div className="relative z-10 min-h-[85vh] flex items-center justify-center text-center px-6">

          <div>

            <img
              src={transparentLogo}
              alt="Bodyshape"
              className="w-[320px] md:w-[650px] mx-auto mb-10"
            />

            <h1 className="text-6xl md:text-8xl xl:text-[120px] font-black uppercase leading-none mb-6">

              TRANSFORM
              <br />

              <span className="text-orange-500">
                YOUR
              </span>{" "}

              <span className="text-lime-400">
                BODY
              </span>

            </h1>

            <p className="text-zinc-300 text-xl uppercase tracking-[0.2em]">

              Stronger Body. Better Life.

            </p>

          </div>

        </div>

      </section>

{/* MEMBERSHIPS */}
<section
  id="memberships"
  className="py-32 px-6 bg-black"
>

  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-20">

      <h2 className="text-7xl md:text-8xl font-black uppercase mb-6">

        GYM
        <span className="text-orange-500">
          {" "}MEMBERSHIPS
        </span>

      </h2>

      <p className="text-zinc-400 uppercase tracking-[0.25em]">
        Choose Your Plan
      </p>

    </div>

    <div className="grid lg:grid-cols-2 gap-10">

      {/* MAIN MEMBERSHIPS */}
      <div className="space-y-6">

        <a
          href="https://your-payment-link.com"
          className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[40px] px-10 py-8 transition-all duration-300 hover:scale-[1.02]"
        >

          <div>

            <h3 className="text-4xl font-black uppercase group-hover:text-orange-500">
              1 Month
            </h3>

            <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
              Unlimited Gym Access
            </p>

          </div>

          <div className="text-6xl font-black text-orange-500">
            €60
          </div>

        </a>

        <a
          href="https://your-payment-link.com"
          className="group flex justify-between items-center bg-zinc-950 border border-orange-500 rounded-[40px] px-10 py-10 transition-all duration-300 hover:scale-[1.03]"
        >

          <div>

            <div className="inline-block bg-orange-500 text-white text-xs px-4 py-2 rounded-full uppercase font-black mb-4">
              Most Popular
            </div>

            <h3 className="text-5xl font-black uppercase group-hover:text-orange-500">
              3 Months
            </h3>

            <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
              Best Transformation Choice
            </p>

          </div>

          <div className="text-7xl font-black text-orange-500">
            €155
          </div>

        </a>

        <a
          href="https://your-payment-link.com"
          className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[40px] px-10 py-8 transition-all duration-300 hover:scale-[1.02]"
        >

          <div>

            <h3 className="text-4xl font-black uppercase group-hover:text-orange-500">
              6 Months
            </h3>

            <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
              Long Term Membership
            </p>

          </div>

          <div className="text-6xl font-black text-orange-500">
            €290
          </div>

        </a>

        <a
          href="https://your-payment-link.com"
          className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[40px] px-10 py-8 transition-all duration-300 hover:scale-[1.02]"
        >

          <div>

            <h3 className="text-4xl font-black uppercase group-hover:text-orange-500">
              12 Months
            </h3>

            <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
              Full Year Membership
            </p>

          </div>

          <div className="text-6xl font-black text-orange-500">
            €500
          </div>

        </a>

      </div>

      {/* SHORT TERM */}
      <div className="bg-zinc-950 border border-lime-400/20 rounded-[40px] p-10">

        <div className="text-lime-400 text-3xl font-black uppercase mb-10">
          Short Term & Daily
        </div>

        <div className="space-y-6">

          <a
            href="https://your-payment-link.com"
            className="flex justify-between items-center bg-black hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
          >

            <span className="text-2xl font-black uppercase">
              Day Pass
            </span>

            <span className="text-4xl font-black">
              €8
            </span>

          </a>

          <a
            href="https://your-payment-link.com"
            className="flex justify-between items-center bg-black hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
          >

            <span className="text-2xl font-black uppercase">
              1 Week
            </span>

            <span className="text-4xl font-black">
              €30
            </span>

          </a>

          <a
            href="https://your-payment-link.com"
            className="flex justify-between items-center bg-black hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
          >

            <span className="text-2xl font-black uppercase">
              2 Weeks
            </span>

            <span className="text-4xl font-black">
              €40
            </span>

          </a>

          <a
            href="https://your-payment-link.com"
            className="flex justify-between items-center bg-black hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
          >

            <span className="text-2xl font-black uppercase">
              3 Weeks
            </span>

            <span className="text-4xl font-black">
              €50
            </span>

          </a>

        </div>

      </div>

    </div>

  </div>

</section>

      {/* PILATES */}
      <section
        id="pilates"
        className="py-32 px-6 bg-black"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-7xl md:text-8xl font-black uppercase mb-6">
              PILATES
            </h2>

            <p className="text-zinc-400 uppercase tracking-[0.2em]">
              Strong Core. Stronger You.
            </p>

          </div>

          {/* REFORMER */}
          <div className="bg-zinc-950 border border-orange-500/20 rounded-[40px] p-10 mb-14">

            <div className="flex items-center gap-6 mb-10">

              <div className="w-28 h-28 rounded-full border-2 border-orange-500 overflow-hidden flex items-center justify-center">

                <img
                  src={reformerLogo}
                  alt="Reformer"
                  className="w-[88%] h-[88%] object-cover"
                />

              </div>

              <h3 className="text-5xl font-black uppercase text-orange-500">
                Reformer
              </h3>

            </div>

            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black rounded-2xl px-8 py-6 hover:border-orange-500 border border-transparent transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    1 / Week
                  </h4>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    4 Classes Monthly
                  </p>

                </div>

                <div className="text-5xl font-black text-orange-500">
                  €50
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black rounded-2xl px-8 py-6 hover:border-orange-500 border border-transparent transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    2 / Week
                  </h4>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    8 Classes Monthly
                  </p>

                </div>

                <div className="text-5xl font-black text-orange-500">
                  €100
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black rounded-2xl px-8 py-6 hover:border-orange-500 border border-transparent transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    3 / Week
                  </h4>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    12 Classes Monthly
                  </p>

                </div>

                <div className="text-5xl font-black text-orange-500">
                  €140
                </div>

              </a>

            </div>

          </div>

          {/* MAT */}
          <div className="bg-zinc-950 border border-lime-400/20 rounded-[40px] p-10">

            <div className="flex items-center gap-6 mb-10">

              <div className="w-28 h-28 rounded-full border-2 border-lime-400 flex items-center justify-center text-5xl">
                🧘
              </div>

              <h3 className="text-5xl font-black uppercase text-lime-400">
                Mat
              </h3>

            </div>

            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black rounded-2xl px-8 py-6 hover:border-lime-400 border border-transparent transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h4 className="text-3xl font-black uppercase group-hover:text-lime-400">
                    1 / Week
                  </h4>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    4 Classes Monthly
                  </p>

                </div>

                <div className="text-5xl font-black text-lime-400">
                  €35
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black rounded-2xl px-8 py-6 hover:border-lime-400 border border-transparent transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h4 className="text-3xl font-black uppercase group-hover:text-lime-400">
                    2 / Week
                  </h4>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    8 Classes Monthly
                  </p>

                </div>

                <div className="text-5xl font-black text-lime-400">
                  €60
                </div>

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* WORKING HOURS */}
      <section
        id="working-hours"
        className="py-32 px-6 bg-black"
      >

        <div className="max-w-5xl mx-auto">

          <div className="text-center mb-20">

            <h2 className="text-6xl md:text-7xl font-black uppercase mb-6">

              WORKING
              <span className="text-orange-500">
                {" "}HOURS
              </span>

            </h2>

          </div>

          <div className="bg-zinc-950 border border-orange-500/20 rounded-[50px] overflow-hidden">

            <div className="flex justify-between px-10 py-10 border-b border-zinc-800">

              <h3 className="text-3xl font-black uppercase text-orange-500">
                Monday - Friday
              </h3>

              <div className="text-4xl font-black">
                7:30 - 21:00
              </div>

            </div>

            <div className="flex justify-between px-10 py-10 border-b border-zinc-800">

              <h3 className="text-3xl font-black uppercase text-lime-400">
                Saturday
              </h3>

              <div className="text-4xl font-black">
                8:00 - 15:00
              </div>

            </div>

            <div className="flex justify-between px-10 py-10">

              <h3 className="text-3xl font-black uppercase text-red-500">
                Sunday
              </h3>

              <div className="text-4xl font-black text-red-500">
                CLOSED
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* GOOGLE MAP */}
      <section className="px-6 pb-32 bg-black">

        <div className="max-w-7xl mx-auto">

          <a
            href="https://maps.google.com/?q=BODY+SHAPE+GYM,+1st+April+39,+Paralimni+5281,+Cyprus"
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden rounded-[50px] border border-orange-500/20"
          >

            <iframe
              src="https://maps.google.com/maps?q=BODY%20SHAPE%20GYM,%201st%20April%2039,%20Paralimni%205281,%20Cyprus&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[500px]"
              allowFullScreen=""
              loading="lazy"
            />

          </a>

        </div>

      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-32 px-6 bg-black"
      >

        <div className="max-w-7xl mx-auto text-center">

          <h2 className="text-6xl md:text-7xl font-black mb-12">

            CONTACT
            <span className="text-orange-500">
              {" "}US
            </span>

          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <a
              href="https://maps.google.com/?q=BODY+SHAPE+GYM,+1st+April+39,+Paralimni+5281,+Cyprus"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-950 rounded-[35px] p-10 hover:border-orange-500 border border-transparent transition-all duration-300 hover:scale-[1.03]"
            >

              <div className="text-6xl mb-6">
                📍
              </div>

              <h3 className="text-3xl font-black mb-4">
                Location
              </h3>

              <p className="text-zinc-400">
                Paralimni, Cyprus
              </p>

            </a>

            <a
              href="tel:+35723820111"
              className="bg-zinc-950 rounded-[35px] p-10 hover:border-orange-500 border border-transparent transition-all duration-300 hover:scale-[1.03]"
            >

              <div className="text-6xl mb-6">
                📞
              </div>

              <h3 className="text-3xl font-black mb-4">
                Phone
              </h3>

              <p className="text-zinc-400">
                +357 23 820111
              </p>

            </a>

            <a
              href="https://www.instagram.com/bodyshapegym_paralimni/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-zinc-950 rounded-[35px] p-10 hover:border-pink-500 border border-transparent transition-all duration-300 hover:scale-[1.03]"
            >

              <div className="text-6xl mb-6">
                📸
              </div>

              <h3 className="text-3xl font-black mb-4">
                Instagram
              </h3>

              <p className="text-zinc-400">
                @bodyshapegym_paralimni
              </p>

            </a>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 py-10 px-6 bg-black text-center text-zinc-500">

        BODYSHAPE PERSONAL STUDIO © 2026

      </footer>

    </div>

  );

}

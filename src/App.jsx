import logo from "./assets/logo gym(2).jpg";
import clinicalLogo from "./assets/clinical_logo.jpg";
import reformerLogo from "./assets/reformer-logo.png";
import transparentLogo from "./assets/bodyshape-transparent.png";export default function BodyshapeGymWebsite() {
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
 	<div className="absolute inset-0 bg-black/25" />

        </div>

        {/* HEADER */}
        <header className="relative z-20 border-b border-zinc-800">

          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

            <img
              src={logo}
              alt="Bodyshape Gym"
              className="w-20 h-20 object-contain rounded-full"
            />

            <nav className="hidden lg:flex items-center gap-10 uppercase font-bold tracking-wide text-zinc-300">

              <a
                href="#memberships"
                className="hover:text-orange-500 transition-all"
              >
                Memberships
              </a>

              <a
                href="#pilates-services"
                className="hover:text-lime-400 transition-all"
              >
                Pilates
              </a>

              <a
                href="#contact"
                className="hover:text-orange-500 transition-all"
              >
                Contact
              </a>

            </nav>

          </div>

        </header>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 min-h-[85vh] flex items-center justify-center text-center">

          <div>

          <img
  src={transparentLogo}
  alt="Bodyshape"
  className="w-[320px] md:w-[700px] mx-auto mb-10 drop-shadow-[0_0_40px_rgba(255,120,0,0.35)]"
/>
            <h1 className="text-6xl md:text-8xl xl:text-[120px] font-black uppercase leading-[0.85] mb-6">

              TRANSFORM
              <br />

              <span className="text-orange-500">
                YOUR
              </span>{" "}

              <span className="text-lime-400">
                BODY
              </span>

            </h1>

            <p className="text-zinc-300 text-xl md:text-2xl tracking-[0.25em] uppercase mb-12">
              Stronger Body. Better Life.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6">

              <a
                href="#memberships"
                className="bg-orange-500 hover:bg-orange-400 px-12 py-5 rounded-2xl text-xl font-black transition-all duration-300 hover:scale-105"
              >
                JOIN NOW
              </a>

              <a
                href="#pilates-services"
                className="border-2 border-lime-400 text-lime-400 hover:bg-lime-400 hover:text-black px-12 py-5 rounded-2xl text-xl font-black transition-all duration-300"
              >
                PILATES
              </a>

            </div>

          </div>

        </div>

      </section>

      {/* PILATES */}
      <section
        id="pilates-services"
        className="py-32 px-6 bg-black"
      >

        <div className="max-w-7xl mx-auto">

          {/* TITLE */}
          <div className="text-center mb-24">

            <h2 className="text-7xl md:text-9xl font-black uppercase leading-none mb-8">
              PILATES
            </h2>

            <p className="text-2xl md:text-3xl uppercase tracking-[0.3em] text-zinc-300">
              Strong Core.
              <span className="text-lime-400 ml-4">
                Stronger You.
              </span>
            </p>

          </div>

          {/* REFORMER */}
          <div className="mb-28">

            <div className="flex items-center gap-6 mb-12">

           <div className="w-32 h-32 rounded-full border-2 border-orange-500 flex items-center justify-center shrink-0 overflow-hidden">

  <img
    src={reformerLogo}
    alt="Reformer Pilates"
    className="w-[88%] h-[88%] object-cover"
  />

</div>
              <h3 className="text-6xl font-black uppercase text-orange-500">
                Reformer
              </h3>

            </div>

            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    Reformer 1/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    4 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-orange-500">
                  €50
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    Reformer 2/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    8 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-orange-500">
                  €100
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    Reformer 3/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    12 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-orange-500">
                  €140
                </div>

              </a>

            </div>

          </div>

          {/* MAT */}
          <div className="mb-28">

            <div className="flex items-center gap-6 mb-12">

              <div className="w-32 h-32 rounded-full border-2 border-lime-400 flex items-center justify-center text-lime-400 text-5xl shrink-0">
                🧘
              </div>

              <h3 className="text-6xl font-black uppercase text-lime-400">
                Mat
              </h3>

            </div>

            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-lime-400/20 hover:border-lime-400 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-lime-400">
                    Mat Pilates 1/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    4 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-lime-400">
                  €35
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-lime-400/20 hover:border-lime-400 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-lime-400">
                    Mat Pilates 2/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    8 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-lime-400">
                  €60
                </div>

              </a>

            </div>

          </div>

          {/* CLINICAL */}
          <div className="mb-20">

            <div className="flex items-center gap-6 mb-12">

              <div className="w-32 h-32 rounded-full border-2 border-orange-500 flex items-center justify-center shrink-0 p-3">
  <img
    src={clinicalLogo}
    alt="Clinical"
    className="w-full h-full object-contain"
  />
</div>
              <h3 className="text-6xl font-black uppercase text-orange-500">
                Clinical
              </h3>

            </div>

            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    Clinical Pilates 2/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    8 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-orange-500">
                  €80
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-zinc-950 border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 hover:scale-[1.02] transition-all duration-300"
              >

                <div>
                  <h4 className="text-3xl font-black uppercase group-hover:text-orange-500">
                    Clinical Pilates 1/Week
                  </h4>

                  <p className="text-zinc-500 mt-2 uppercase tracking-[0.2em]">
                    4 Classes Per Month
                  </p>
                </div>

                <div className="text-5xl font-black text-orange-500">
                  €40
                </div>

              </a>

            </div>

          </div>

        </div>

      </section>

      {/* MEMBERSHIPS */}
      <section
        id="memberships"
        className="py-32 px-6 bg-black"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-24">

            <h2 className="text-6xl md:text-7xl font-black mb-8">
              MEMBERSHIP
              <br />
              <span className="text-orange-500">
                PLANS
              </span>
            </h2>

            <p className="text-zinc-400 text-xl uppercase tracking-[0.2em]">
              Choose Your Plan
            </p>

          </div>

          <div className="bg-zinc-950 border border-orange-500/20 rounded-[50px] p-10 grid lg:grid-cols-2 gap-12">

            {/* LEFT SIDE */}
            <div className="space-y-6">

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 transition-all duration-300 hover:scale-[1.02]"
              >

                <div>

                  <h3 className="text-4xl font-black uppercase group-hover:text-orange-500">
                    1 Month
                  </h3>

                  <p className="text-zinc-500 uppercase tracking-[0.2em] mt-2">
                    Full Gym Access
                  </p>

                </div>

                <div className="text-6xl font-black text-orange-500">
                  €60
                </div>

              </a>

              <a
                href="https://your-payment-link.com"
                className="group flex justify-between items-center bg-black border border-orange-500 rounded-[35px] px-10 py-10 transition-all duration-300 hover:scale-[1.03]"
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
                className="group flex justify-between items-center bg-black border border-orange-500/20 hover:border-orange-500 rounded-[35px] px-10 py-8 transition-all duration-300 hover:scale-[1.02]"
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

            </div>

            {/* RIGHT SIDE */}
            <div className="bg-black border border-lime-400/20 rounded-[40px] p-10">

              <div className="text-lime-400 text-3xl font-black uppercase mb-10">
                Short Term & Daily
              </div>

              <div className="space-y-6">

                <a
                  href="https://your-payment-link.com"
                  className="flex justify-between items-center bg-zinc-950 hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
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
                  className="flex justify-between items-center bg-zinc-950 hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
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
                  className="flex justify-between items-center bg-zinc-950 hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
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
                  className="flex justify-between items-center bg-zinc-950 hover:bg-lime-400 hover:text-black rounded-2xl px-8 py-6 transition-all duration-300"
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
{/* WORKING HOURS */}
<section
  id="working-hours"
  className="py-32 px-6 bg-black"
>

  <div className="max-w-5xl mx-auto">

    {/* TITLE */}
    <div className="text-center mb-20">

      <h2 className="text-6xl md:text-7xl font-black uppercase mb-6">

        WORKING
        <span className="text-orange-500">
          {" "}HOURS
        </span>

      </h2>

      <p className="text-zinc-400 uppercase tracking-[0.3em]">
        ΩΡΑΡΙΟ ΛΕΙΤΟΥΡΓΕΙΑΣ
      </p>

    </div>

    {/* HOURS BOX */}
    <div className="bg-black border border-orange-500/20 rounded-[50px] overflow-hidden">

      {/* WEEKDAYS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-10 py-10 border-b border-zinc-800 hover:bg-zinc-950 transition-all duration-300">

        <div>

          <h3 className="text-3xl md:text-4xl font-black uppercase text-orange-500 mb-2">
            Monday - Friday
          </h3>

          <p className="text-zinc-500 uppercase tracking-[0.2em]">
            Δευτέρα - Παρασκευή
          </p>

        </div>

        <div className="text-5xl md:text-6xl font-black text-white mt-6 md:mt-0">
          7:30 - 21:00
        </div>

      </div>

      {/* SATURDAY */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-10 py-10 border-b border-zinc-800 hover:bg-zinc-950 transition-all duration-300">

        <div>

          <h3 className="text-3xl md:text-4xl font-black uppercase text-lime-400 mb-2">
            Saturday
          </h3>

          <p className="text-zinc-500 uppercase tracking-[0.2em]">
            Σάββατο
          </p>

        </div>

        <div className="text-5xl md:text-6xl font-black text-white mt-6 md:mt-0">
          8:00 - 15:00
        </div>

      </div>

      {/* SUNDAY */}
      <div className="flex flex-col md:flex-row md:items-center justify-between px-10 py-10 hover:bg-zinc-950 transition-all duration-300">

        <div>

          <h3 className="text-3xl md:text-4xl font-black uppercase text-red-500 mb-2">
            Sunday
          </h3>

          <p className="text-zinc-500 uppercase tracking-[0.2em]">
            Κυριακή
          </p>

        </div>

        <div className="text-5xl md:text-6xl font-black text-red-500 mt-6 md:mt-0 uppercase">
          Closed
        </div>

      </div>

    </div>

  </div>

</section>
{/* MAP */}
<section className="px-6 pb-32 bg-black">

  <div className="max-w-7xl mx-auto">

    <a
      href="https://maps.google.com/?q=BODY+SHAPE+GYM,+1st+April+39,+Paralimni+5281,+Cyprus"
      target="_blank"
      rel="noopener noreferrer"
      className="relative block overflow-hidden rounded-[50px] border border-orange-500/20 hover:border-orange-500 transition-all duration-500 group"
    >

      {/* MAP IMAGE */}
<iframe
  src="https://maps.google.com/maps?q=BODY%20SHAPE%20GYM,%201st%20April%2039,%20Paralimni%205281,%20Cyprus&t=&z=15&ie=UTF8&iwloc=&output=embed"
  className="w-full h-[500px]"
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/45" />

      {/* PIN */}
      <div className="absolute inset-0 flex items-center justify-center">

        <div className="animate-bounce text-8xl drop-shadow-[0_0_30px_rgba(255,120,0,0.8)]">
          📍
        </div>

      </div>

      {/* TEXT */}
      <div className="absolute bottom-10 left-10 z-10">

        <h3 className="text-5xl md:text-6xl font-black uppercase mb-4">

          FIND
          <span className="text-orange-500">
            {" "}US
          </span>

        </h3>

        <p className="text-zinc-200 uppercase tracking-[0.2em] text-lg mb-2">
          BODY SHAPE GYM
        </p>

        <p className="text-zinc-300 text-lg">
          1st April 39, Paralimni 5281, Cyprus
        </p>

      </div>

    </a>

  </div>

</section>
     {/* CONTACT */}
<section
  id="contact"
className="relative py-32 px-6 overflow-hidden bg-black"
>

  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-24">

      <h2 className="text-6xl md:text-7xl font-black mb-8">

        CONTACT
        <span className="text-orange-500">
          {" "}US
        </span>

      </h2>

    </div>

    <div className="grid md:grid-cols-3 gap-8">

      {/* LOCATION */}
      <a
        href="https://maps.google.com/?q=BODY+SHAPE+GYM,+1st+April+39,+Paralimni+5281,+Cyprus"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 text-center hover:border-orange-500 hover:scale-[1.03] transition-all duration-300 block"
      >

        <div className="text-6xl mb-8">
          📍
        </div>

        <h3 className="text-3xl font-black mb-6">
          Location
        </h3>

        <p className="text-zinc-400 text-lg">
          1st April 39, Paralimni
        </p>

        <div className="mt-6 text-orange-500 uppercase tracking-[0.2em] font-black">
          Open Maps
        </div>

      </a>

      {/* PHONE */}
      <a
        href="tel:+35723820111"
        className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 text-center hover:border-orange-500 hover:scale-[1.03] transition-all duration-300 block"
      >

        <div className="text-6xl mb-8">
          📞
        </div>

        <h3 className="text-3xl font-black mb-6">
          Phone
        </h3>

        <p className="text-zinc-400 text-lg">
          +357 23 820111
        </p>

        <div className="mt-6 text-orange-500 uppercase tracking-[0.2em] font-black">
          Tap To Call
        </div>

      </a>

      {/* INSTAGRAM */}
      <a
       href="https://www.instagram.com/bodyshapegym_paralimni/"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-zinc-950 border border-zinc-800 rounded-[40px] p-10 text-center hover:border-pink-500 hover:scale-[1.03] transition-all duration-300 block"
      >

        <div className="text-6xl mb-8">
          📸
        </div>

        <h3 className="text-3xl font-black mb-6">
          Instagram
        </h3>

        <p className="text-zinc-400 text-lg">
          @bodyshapegym_paralimni
        </p>

        <div className="mt-6 text-pink-500 uppercase tracking-[0.2em] font-black">
          Open Instagram
        </div>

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

import Image from "next/image";
import Link from "next/link";
import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

export default function CreateOfferPage() {
  return (
    <>
      <Navbar />

      <main className="w-full bg-white">
        {/* Titre de la page */}
        <section className="px-5 pt-20 text-center md:pt-28">
          <h1 className="text-2xl font-bold text-[#292929] md:text-3xl">
            Associez une ou plusieurs tâches
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm text-[#858585] md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Adipiscing at convallis justo, pellentesque aliquet.
          </p>
        </section>

        {/* Formulaire et illustration */}
        <section className="mx-auto grid max-w-[1060px] grid-cols-1 items-center gap-10 px-6 pb-20 pt-16 md:grid-cols-2 md:gap-8 md:pt-20">
          
          {/* Formulaire */}
          <div className="w-full max-w-[440px]">
            <form className="w-full">
              {/* Nom de l'offre */}
              <div>
                <label
                  htmlFor="offerName"
                  className="mb-3 block text-sm font-bold text-[#07152D]"
                >
                  Nom de l’offre
                </label>

                <input
                  type="text"
                  id="offerName"
                  placeholder="Conception de site Web"
                  className="h-[42px] w-full rounded-md border border-[#078ED0] px-4 text-sm text-[#252525] outline-none focus:ring-2 focus:ring-[#078ED0]/20"
                />
              </div>

              {/* Budget général */}
              <div className="mt-8">
                <label className="mb-3 block text-sm font-bold text-[#07152D]">
                  Budget général
                </label>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Devise"
                    className="h-[41px] w-[80px] rounded-md border border-[#444444] bg-[#444444] px-2 text-sm font-bold text-white outline-none"
                    defaultValue="XOF"
                  >
                    <option value="XOF">XOF</option>
                  </select>

                  <input
                    type="number"
                    placeholder="30000"
                    className="h-[41px] min-w-0 flex-1 rounded-md border border-[#D5D5D5] px-4 text-sm text-[#252525] outline-none focus:border-[#078ED0]"
                  />
                </div>

                <div className="mt-3 pl-[88px]">
                  <input
                    type="number"
                    placeholder="60000"
                    className="h-[41px] w-full rounded-md border border-[#D5D5D5] px-4 text-sm text-[#252525] outline-none focus:border-[#078ED0]"
                  />
                </div>
              </div>

              {/* Bouton */}
              <div className="mt-10 flex justify-end">
                <Link
                  href="/tasks/new"
                  className="flex h-[42px] w-[174px] items-center justify-center rounded-md bg-[#078ED0] text-sm font-medium text-white transition hover:bg-[#067DB8]"
                >
                  Ajouter une tâche
                </Link>
              </div>
            </form>
          </div>

          {/* Illustration */}
          <div className="flex w-full items-center justify-center">
            <Image
              src="/images/ajout de tâche.png"
              alt="Personnage travaillant sur un ordinateur"
              width={626}
              height={634}
              priority
              className="h-auto w-full max-w-[510px] object-contain"
            />
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

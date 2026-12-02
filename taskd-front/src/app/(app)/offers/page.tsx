
"use client";

import { useMemo, useState } from "react";

import AppNavbar from "../../../components/AppNavbar/AppNavbar";
import Footer from "../../../components/Footer/Footer";

import {
  offers,
  OfferSearch,
  OfferList,
} from "features/offers";

export default function OffersPage() {
  const [search, setSearch] = useState("");

  const filteredOffers = useMemo(() => {
    return offers.filter((offer) =>
      offer.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <AppNavbar />

      <main className="mx-auto w-full max-w-[785px] flex-1 pt-[54px]">
        {/* En-tête */}
        <div className="mb-[42px] flex items-center justify-between">
          <h1 className="max-w-[410px] text-[25px] font-bold leading-[1.12] text-[#292929]">
            Ajoutez encore plus d’offres et optimisez vos projets
          </h1>

          <a
            href="/offers/new"
            className="flex h-[35px] w-[152px] shrink-0 items-center justify-center rounded-[5px] bg-[#0798DC] text-[11px] font-medium text-white transition hover:bg-[#0785C1]"
          >
            Poster une offre
          </a>
        </div>

        {/* Recherche */}
        <div className="mb-[41px]">
          <OfferSearch
            value={search}
            onChange={setSearch}
          />
        </div>

        {/* Liste des offres */}
        <OfferList offers={filteredOffers} />

        {/* Voir plus */}
        <div className="py-[19px] text-center">
          <button
            type="button"
            className="text-[13px] font-bold text-[#111111] underline underline-offset-2"
          >
            Voir plus ...
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}

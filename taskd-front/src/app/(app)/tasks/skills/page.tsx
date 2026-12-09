
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Navbar from "../../../../components/Navbar/Navbar";
import Footer from "../../../../components/Footer/Footer";

import {
  SkillsSelector,
  LevelSelect,
  BudgetFields,
} from "features/task-wizard/skills";

export default function SkillsPage() {
  const [selectedSkills, setSelectedSkills] = useState([
    "Web Design",
    "UX/UI Design",
  ]);

  const [level, setLevel] = useState("Expert");
  const [minBudget, setMinBudget] = useState("30000");
  const [maxBudget, setMaxBudget] = useState("60000");

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <Navbar />

      <section className="mx-auto w-full max-w-[1350px] px-5 pb-[60px] pt-10 md:px-10">

        <h1 className="max-w-[550px] text-[30px] font-bold leading-[1.08] text-[#292929] md:text-[32px]">
          Trouvez le bon collaborateur
          <br />
          qu’il vous faut !
        </h1>

        {/* Barre de progression */}
        <nav
          aria-label="Progression de création de tâche"
          className="mb-[42px] mt-[76px] flex flex-wrap items-center gap-7"
        >
          <Link
            href="/tasks/new"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Tâches
          </Link>

          <Link
            href="/tasks/attachments"
            className="border-b-2 border-[#5bb66b] pb-2 text-[16px] font-semibold text-[#5bb66b]"
          >
            <span className="mr-2">☑</span>
            Pièces jointes
          </Link>

          <Link
            href="/tasks/skills"
            aria-current="step"
            className="border-b-2 border-[#b9d9bd] pb-2 text-[16px] font-semibold text-[#a9cfae]"
          >
            <span className="mr-2">●</span>
            Compétences
          </Link>

          <Link
            href="/tasks/tests"
            className="border-b-2 border-[#e1e1e1] pb-2 text-[16px] text-[#d1d1d1]"
          >
            Tests
          </Link>
        </nav>

        {/* Carte principale */}
        <div className="grid min-h-[595px] overflow-hidden rounded-[16px] bg-white md:grid-cols-[44.5%_55.5%]">

          {/* Image */}
          <div className="relative min-h-[420px] overflow-hidden bg-[#29a9ed] md:min-h-[595px]">
            <Image
              src="/images/skills-woman.png"
              alt="Collaboratrice"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover object-top"
            />
          </div>

          {/* Formulaire */}
          <div className="flex flex-col justify-between px-6 py-8 md:px-[65px] md:py-[30px]">

            <div className="space-y-[34px]">

              <SkillsSelector
                selectedSkills={selectedSkills}
                onChange={setSelectedSkills}
              />

              <LevelSelect
                level={level}
                onChange={setLevel}
              />

              <BudgetFields
                minBudget={minBudget}
                maxBudget={maxBudget}
                onMinChange={setMinBudget}
                onMaxChange={setMaxBudget}
              />

            </div>

            {/* Plage du budget et navigation */}
            <div className="mt-12">

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d0d0d0] pb-3">
                <span className="text-[16px] font-semibold text-[#777]">
                  Plage du budget
                </span>

                <strong className="text-[19px] font-bold text-[#071326]">
                  XOF 15000 - 25000
                </strong>
              </div>

              <div className="mt-[34px] grid grid-cols-2 gap-4">

                <Link
                  href="/tasks/attachments"
                  className="flex h-[42px] items-center justify-center rounded-[7px] border border-[#159bd8] text-[14px] font-medium text-[#159bd8] transition hover:bg-[#eef8fd]"
                >
                  Précédent
                </Link>

                <Link
                  href="/tasks/tests"
                  className="flex h-[42px] items-center justify-center rounded-[7px] bg-[#0798dc] text-[14px] font-medium text-white transition hover:bg-[#0786c2]"
                >
                  Suivant
                </Link>

              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

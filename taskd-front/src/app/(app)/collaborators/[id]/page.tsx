
import Link from "next/link";
import { notFound } from "next/navigation";

import AppNavbar from "../../../../components/AppNavbar/AppNavbar";
import Footer from "../../../../components/Footer/Footer";

import {
  CollaboratorProfile,
  ReviewsList,
  Portfolio,
  collaborator,
  collaboratorStats,
  reviews,
  experiences,
  education,
} from "features/collaborators";

interface CollaboratorPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CollaboratorPage({
  params,
}: CollaboratorPageProps) {
  const { id } = await params;

  if (id !== String(collaborator.id)) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#f8f8f8]">
      <AppNavbar />

      <main className="mx-auto max-w-[820px] px-4 py-8">
        <Link
          href="/offers"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-800 hover:text-sky-600"
        >
          <span aria-hidden="true">←</span>
          Retour
        </Link>

        <div className="space-y-6">
          <CollaboratorProfile
            collaborator={collaborator}
            stats={collaboratorStats}
          />

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
            <ReviewsList reviews={reviews} />

            <Portfolio
              experiences={experiences}
              education={education}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

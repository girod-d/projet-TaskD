
import { Badge } from "ui/Badge";

interface OfferSummaryProps {
  title: string;
  description: string;
  skills: string[];
  minBudget: number;
  maxBudget: number;
  deadline: string;
  availableTasks: number;
}

export default function OfferSummary({
  title,
  description,
  skills,
  minBudget,
  maxBudget,
  deadline,
  availableTasks,
}: OfferSummaryProps) {
  return (
    <article className="rounded-[12px] bg-white p-6">

      <div className="grid grid-cols-[1fr_220px] gap-6">

        {/* Informations de l'offre */}
        <div className="flex gap-3">
          <div className="h-[60px] w-[68px] shrink-0 rounded-md bg-[#E9E9E9]" />

          <div>
            <h2 className="mb-2 text-[13px] font-bold text-[#222222]">
              {title}
            </h2>

            <p className="text-[10px] leading-[16px] text-[#777777]">
              {description}
            </p>
          </div>
        </div>

        {/* Budget et compétences */}
        <div>
          <p className="mb-5 text-[16px] font-bold text-[#222222]">
            EUR {minBudget} - {maxBudget}
          </p>

          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill}>
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Deadline et tâches disponibles */}
      <div className="mt-6 flex items-center gap-10">
        <div>
          <p className="text-[10px] text-[#777777]">
            Deadline de la tâche
          </p>

          <p className="text-[11px] font-bold text-[#222222]">
            {deadline}
          </p>
        </div>

        <div>
          <p className="text-[10px] text-[#279D4C]">
            tâches disponibles:
          </p>

          <p className="text-[11px] font-bold text-[#222222]">
            {String(availableTasks).padStart(2, "0")}
          </p>
        </div>
      </div>
    </article>
  );
}

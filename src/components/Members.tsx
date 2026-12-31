import { useLanguage } from "@/contexts/LanguageContext";
import MemberCard from "./MemberCard";

import nynaImg from "@/assets/members/NYNA.jpg";
import elmaImg from "@/assets/members/ELMA.jpg";
import joannaImg from "@/assets/members/JOANNA.jpg";
import nadaImg from "@/assets/members/NADA.jpg";
import nindaImg from "@/assets/members/NINDA.jpg";
import risaImg from "@/assets/members/RISA.jpg";

const members = [
  { name: "NYNA", birthday: "3 April", image: nynaImg },
  { name: "ELMA", birthday: "4 Januari", image: elmaImg },
  { name: "JOANNA", birthday: "24 Juli", image: joannaImg },
  { name: "NADA", birthday: "5 Januari", image: nadaImg },
  { name: "NINDA", birthday: "26 Oktober", image: nindaImg },
  { name: "RISA", birthday: "9 Februari", image: risaImg },
];

const Members = () => {
  const { t } = useLanguage();

  return (
    <section id="members" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 -right-20 w-64 h-64 bg-secondary/30 border-[6px] border-foreground/20 rotate-12" />
      <div className="absolute bottom-20 -left-20 w-48 h-48 bg-accent/30 border-[6px] border-foreground/20 -rotate-12" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-16">
          <div className="inline-block rotate-2 mb-6">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tight bg-primary px-8 py-4 border-[6px] border-foreground shadow-brutal-lg">
              {t("meet our members")}
            </h2>
          </div>
          <p className="text-xl font-bold uppercase tracking-widest text-muted-foreground">
             ONE FAMILY • LIMITLESS ENERGY 
          </p>
        </div>

        {/* Members Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8">
          {members.map((member, index) => (
            <MemberCard
              key={index}
              name={member.name}
              birthday={member.birthday}
              image={member.image}
              index={index}
            />
          ))}
        </div>

        <aside
          aria-labelledby="recruitment-title"
          className="mt-16 md:mt-24 relative bg-primary border-[4px] md:border-[6px] border-foreground p-6 md:p-10 lg:p-12 shadow-brutal-lg rotate-[-1deg]"
        >
          <div className="absolute -top-5 -left-3 md:-left-5 w-12 h-12 md:w-16 md:h-16 bg-secondary border-[4px] border-foreground -rotate-12" aria-hidden="true" />
          <div className="absolute -bottom-4 -right-3 md:-right-5 w-14 h-14 md:w-20 md:h-20 bg-accent border-[4px] border-foreground rotate-12" aria-hidden="true" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 md:gap-8">
            <div className="max-w-3xl">
              <div className="inline-block mb-4 bg-foreground text-background px-4 py-2 border-[3px] border-foreground rotate-2">
                <p className="text-sm md:text-base font-black uppercase tracking-widest">
                  {t("openRecruitment")}
                </p>
              </div>
              <h3
                id="recruitment-title"
                className="text-3xl md:text-5xl font-black uppercase mb-3 md:mb-4"
              >
                {t("recruitmentTitle")}
              </h3>
              <p className="text-base md:text-xl font-bold leading-relaxed">
                {t("recruitmentDescription")}
              </p>
            </div>

            <a
              href="https://forms.gle/ctG6yvYR94dcLYDW8"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brutal-secondary shrink-0 text-base md:text-lg px-8 py-4 text-center rotate-2"
            >
              {t("applyNow")} →
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Members;

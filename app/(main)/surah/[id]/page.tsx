import { getSurahById } from "@/actions/quires/surah.api";
import AyahCard from "@/app/components/shared/AyahCard";
import Container from "@/app/components/shared/Container";
import { TAyah } from "@/app/redux/types/TQuran";

interface SurahPageProps {
  params: Promise<{ id: string }>;
}

export default async function SurahPage({ params }: SurahPageProps) {
  const { id } = await params;
  const res = await getSurahById(id);

  if (!res?.success || !res.data) {
    return (
      <Container>
        <div className="py-20 text-center text-muted text-sm">
          Failed to load surah.
        </div>
      </Container>
    );
  }

  const { name_ar, name_en, surah, type, ayahs } = res.data;

  return (
    <div className="min-h-screen from-base to-surface">
      <Container className="py-12 space-y-12">

        {/* HEADER */}
        <div className="text-center space-y-4">

          <div className="flex  justify-center items-center flex-row gap-2 border-b mx-auto w-fit">
            <h1 className="text-3xl md:text-4xl lg:text-3xl text-primary leading-relaxed">
              {name_ar}
            </h1>
            <div className="border-4 rounded-full h-2 w-2" />
            <h2 className="text-lg lg:text-xl 2xl:text-3xl text-secondary tracking-wide">
              {name_en}
            </h2>
          </div>
        </div>


      </Container>
    </div>
  );
}

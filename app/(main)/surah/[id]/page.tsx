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


  return null;
}

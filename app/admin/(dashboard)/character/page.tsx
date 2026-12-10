import { Suspense } from "react";
import { getAllSkillsAdmin, getCharacterProfileAdmin } from "@/lib/data";
import { CharacterEditor } from "@/components/admin/character-editor";

async function CharacterPageContent() {
  const [character, skills] = await Promise.all([
    getCharacterProfileAdmin(),
    getAllSkillsAdmin(),
  ]);
  return <CharacterEditor character={character} skills={skills} />;
}

export default function AdminCharacterPage() {
  return (
    <Suspense
      fallback={
        <div className="font-mono text-xs text-[#98A2BD]">
          Loading character editor...
        </div>
      }
    >
      <CharacterPageContent />
    </Suspense>
  );
}

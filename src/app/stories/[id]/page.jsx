import Title from "@/components/Title";

export default async function StoryDetails({ params }) {
  const { id } = await params;
  console.log("Story ID:", id);
  return (
    <div>
      <div>
        <Title>Story Details</Title>
      </div>
      <div>
        <p>Story ID: {id}</p>
      </div>
    </div>
  );
}

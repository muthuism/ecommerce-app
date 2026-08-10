import SectionTitle from "../common/SectionTitle";

const categories = ["Electronics", "Fashion", "Home", "Beauty"];

const CategorySection = () => {
  return (
    <section className="py-16">
      <div className="container-wrapper">
        <SectionTitle title="Categories" />

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((category) => (
            <div key={category} className="rounded-lg border p-6 text-center">
              {category}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;

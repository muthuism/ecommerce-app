import SectionTitle from "../common/SectionTitle";

const FeaturedProducts = () => {
  return (
    <section className="py-16">
      <div className="container-wrapper">
        <SectionTitle title="Featured Products" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="rounded-lg border p-6">
              Product {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

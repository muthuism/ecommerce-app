interface SectionTitleProps {
  title: string;
}

const SectionTitle = ({ title }: SectionTitleProps) => {
  return <h2 className="mb-8 text-3xl font-bold">{title}</h2>;
};

export default SectionTitle;

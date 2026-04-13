export default function PageHeader({ text, subtext }) {
  return (
    <div className="books-header-box text-center">
      <h1 className="books-title">{text}</h1>
      <p className="books-subtitle">{subtext}</p>
    </div>
  );
}

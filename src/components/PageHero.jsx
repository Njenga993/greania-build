function PageHero({ image, alt, title, text, position, children }) {
  return (
    <header className="page-hero">
      <img src={image} alt={alt} fetchPriority="high" style={{ objectPosition: position }} />
      <div className="page-hero-panel">
        <h1>{title}</h1>
        <p className="lead">{text}</p>
        {children}
      </div>
    </header>
  );
}

export default PageHero;

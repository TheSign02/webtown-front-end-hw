function Masonry() {
  return (
    <>
      <div className="container">
        {Array.from({ length: 40 }).map((_, i) => {
          const imageNumber = ((i % 11) + 1).toString().padStart(3, "0");
          const imagePath = `/assets/${imageNumber}.jpg`;
          return (
            <img key={i} src={imagePath} alt={`Image ${imageNumber}`} />
          );
        })}
      </div>
    </>
  );
}

export default Masonry;

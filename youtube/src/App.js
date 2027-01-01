const VIDEOS = [
  {
    id: 1,
    title: "How to learn React",
    url: "https://www.youtube.com/watch?v=SqcY0GlETPk&t=163s",
    cover: "https://miro.medium.com/v2/1*NJSv6DGoKTloI8d8im98zg.png",
  },

  {
    id: 2,
    title: "How to learn CSS",
    url: "https://www.youtube.com/watch?v=tfzGsCxutWk",
    cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZPDEe7gBc99j6CFp9nu4KsGa8W1o-kR3FADRgUI_44g&s=10",
  }
];

const App = () => {
  return (
      <>
        {VIDEOS.map(video => {
          return <a href={video.url} target="_blank" rel="noreferrer" key={video.id}>
            <img src={video.cover} alt={video.title} />
            <h3>{video.title}</h3>
          </a>
        })}
      </>
  );
}

export default App;

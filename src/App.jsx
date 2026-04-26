import data from './data'

function App() {
  const albumCount = data.artists.reduce(
    (total, artist) => total + artist.albums.length,
    0,
  )

  return (
    <main className="site-shell">
      <section className="hero" aria-labelledby="label-title">
        <div className="hero__content">
          <p className="eyebrow">Independent label / {data.city}</p>
          <h1 id="label-title">{data.label}</h1>
          <p className="tagline">{data.tagline}</p>
          <p className="intro">
            Since {data.founded}, we have championed artists building distinct
            sounds across the Pacific Northwest and beyond.
          </p>
        </div>

        <div className="hero__panel" aria-label="Label highlights">
          <div>
            <span>{data.artists.length}</span>
            <p>Artists</p>
          </div>
          <div>
            <span>{albumCount}</span>
            <p>Albums</p>
          </div>
          <div>
            <span>{new Date().getFullYear() - data.founded}</span>
            <p>Years active</p>
          </div>
        </div>
      </section>

      <section className="artists-section" aria-labelledby="artists-title">
        <div className="section-heading">
          <p className="eyebrow">Current roster</p>
          <h2 id="artists-title">Artists shaping the Wavelength sound</h2>
        </div>

        <div className="artist-grid">
          {data.artists.map((artist) => (
            <article className="artist-card" key={artist.id}>
              <div className="artist-card__header">
                <div className="artist-mark" aria-hidden="true">
                  {artist.name
                    .split(' ')
                    .map((word) => word[0])
                    .join('')}
                </div>
                <div>
                  <h3>{artist.name}</h3>
                  <p>{artist.genre}</p>
                </div>
              </div>

              <p className="artist-bio">{artist.bio}</p>

              <div className="album-list" aria-label={`${artist.name} albums`}>
                {artist.albums.map((album) => (
                  <div className="album" key={`${artist.id}-${album.title}`}>
                    <span>{album.title}</span>
                    <time dateTime={String(album.year)}>{album.year}</time>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App

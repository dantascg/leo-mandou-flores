// Dados soltos, fáceis de editar sem caçar dentro dos componentes.
export const SITE = {
  releaseYear: 2026,
  // O pré-save foi encerrado após o lançamento.
  presave: "",
  // Altere para true para exibir novamente o botao STORY no formulario.
  showStoryButton: false,
  album: {
    spotify: "https://open.spotify.com/album/2WBKedkDf3hukay8G30ORB",
    appleMusic: "https://music.apple.com/br/album/l%C3%A9o-mandou-flores/6839724010",
    youtube: "https://www.youtube.com/playlist?list=PLZk8uWuO8KCA",
    soundcloud: "https://soundcloud.com/leonandradej/sets/leo-mandou-flores",
  },
  // Mantido para referência do lançamento; não é mais usado pela contagem regressiva.
  releaseDate: "2026-12-05T00:00:00-03:00",
  instagramHandle: "@leomandouflores",
  instagramUrl: "https://instagram.com/leomandouflores",

  streaming: [
    { name: "Spotify", href: "https://open.spotify.com/album/2WBKedkDf3hukay8G30ORB", icon: "/streaming/spotify.png" },
    { name: "Apple Music", href: "https://music.apple.com/br/album/l%C3%A9o-mandou-flores/6839724010", icon: "/streaming/apple-music.png" },
    { name: "YouTube Music", href: "https://www.youtube.com/playlist?list=PLZk8uWuO8KCA", icon: "/streaming/youtube.png" },
    { name: "SoundCloud", href: "https://soundcloud.com/leonandradej/sets/leo-mandou-flores", icon: "/streaming/soundcloud.png" },
  ],
};

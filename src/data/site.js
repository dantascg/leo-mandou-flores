// Dados soltos, fáceis de editar sem caçar dentro dos componentes.
export const SITE = {
  releaseYear: 2026,
  // Preencha com o link da campanha para trocar os ícones por um botão PRÉ-SAVE.
  presave: "",
  // Altere para true para exibir novamente o botao STORY no formulario.
  showStoryButton: false,
  // No lançamento, basta substituir os hrefs abaixo pelos links finais do álbum.
  album: {
    spotify: "https://open.spotify.com/album/2WBKedkDf3hukay8G30ORB",
    appleMusic: "https://music.apple.com/br/album/l%C3%A9o-mandou-flores/6839724010",
    youtube: "https://www.youtube.com/@leonandradej/videos",
    soundcloud: "https://soundcloud.com/leonandradej/tracks",
  },
  // Meia-noite do dia 5, horário de Brasília.
  releaseDate: "2026-12-05T00:00:00-03:00",
  instagramHandle: "@leonandradej",
  instagramUrl: "https://instagram.com/leonandradej",

  // STREAMING: troque "href" pelo link real de cada plataforma quando
  // tiver. O ícone de cada uma vem de public/streaming/<icon>.svg —
  // pra trocar o desenho do ícone, basta substituir o arquivo com o
  // MESMO NOME (não precisa mexer em código nenhum).
  // YouTube e SoundCloud ficam fora por enquanto. Para voltar, cole de novo:
  // { name: "YouTube Music", href: "LINK", icon: "/streaming/youtube.png" },
  // { name: "SoundCloud", href: "LINK", icon: "/streaming/soundcloud.png" },
  streaming: [
    { name: "Spotify", href: "https://open.spotify.com/album/2WBKedkDf3hukay8G30ORB", icon: "/streaming/spotify.png" },
    { name: "Apple Music", href: "https://music.apple.com/br/album/l%C3%A9o-mandou-flores/6839724010", icon: "/streaming/apple-music.png" },
  ],
};

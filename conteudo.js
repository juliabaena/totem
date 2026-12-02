/* =====================================================================
   CONTEÚDO DO TOTEM — é só editar este arquivo.
   ---------------------------------------------------------------------
   INSTAGRAM: cole o link do post ou reel, entre aspas, seguido de vírgula.
     ex.: "https://www.instagram.com/p/DgcgThUmSyt/",
   O primeiro da lista é o primeiro que aparece no topo da pilha.

   LINKEDIN: no post, clique em "…" > "Incorporar este post" e copie
   o endereço que está dentro de src="..." (começa com
   https://www.linkedin.com/embed/feed/update/urn:li:...). Cole na lista.

   IMAGEM PRÓPRIA (opcional): coloque o arquivo na pasta "fotos" e use
     { img: "fotos/nome-do-arquivo.jpg", legenda: "Texto curto" },
   ===================================================================== */

window.TOTEM = {
  titulo: "Sindusfarma nas redes",
  subtitulo: "Toque em uma marca para ver as novidades",
  voltarAoInicioEm: 90,   // segundos sem toque até voltar à tela inicial
  passarSozinhoEm: 8,     // segundos sem toque até a pilha passar sozinha

  marcas: [
    {
      id: "sindusfarma",
      nome: "Sindusfarma",
      descricao: "Liderança na indústria farmacêutica, fazendo saúde no Brasil desde 1933",
      // identidade: arquivos oficiais em I:\Mídias\Logos\Logos sindus
      logo: "logos/sindusfarma-branco.svg",
      simbolo: "logos/sindusfarma-simbolo-branco.svg",
      fonte: "Inter",
      fundo: "linear-gradient(160deg, #002066 0%, #002D78 45%, #005AAA 100%)",
      cor: "#002D78",
      destaque: "#00B4E6",
      destaque2: "#005AAA",
      instagram: {
        perfil: "https://www.instagram.com/sindusfarma/",
        arroba: "@sindusfarma",
        posts: [
          "https://www.instagram.com/p/DgcgThUmSyt/",
          "https://www.instagram.com/p/DgaC-NIkdvf/",
          "https://www.instagram.com/p/DgYiLPAGXVA/",
          "https://www.instagram.com/reel/DgXr6wZA5FG/",
          "https://www.instagram.com/reel/DgTep8jgT1-/",
          "https://www.instagram.com/p/DgP9khGgSQK/",
          "https://www.instagram.com/reel/DgPqE8Vgrni/",
          "https://www.instagram.com/p/DgOBmplGTXi/",
        ],
      },
      linkedin: {
        perfil: "https://www.linkedin.com/company/1318565/",
        arroba: "Sindusfarma",
        posts: [
          // cole aqui os links de incorporação dos posts do LinkedIn
        ],
      },
    },
    {
      id: "videbula",
      nome: "Vide Bula",
      descricao: "Seu guia inteligente no combate à desinformação sobre saúde e a indústria farmacêutica",
      // identidade: logo em I:\Mídias\Logos\Logos Vide Bula + site videbula.org.br
      logo: "logos/videbula-fundo-escuro.png",
      fonte: "Lexend",
      fundo: "linear-gradient(160deg, #0B1F3A 0%, #123A5C 55%, #0E4A4C 100%)",
      cor: "#123A5C",
      destaque: "#5CDBEE",   // azul da cápsula
      destaque2: "#32D0AA",  // verde da cápsula
      instagram: {
        perfil: "https://www.instagram.com/videbula.org.br/",
        arroba: "@videbula.org.br",
        posts: [
          "https://www.instagram.com/reel/Dgaygu8SogA/",
          "https://www.instagram.com/p/DgQYM0KFqq1/",
          "https://www.instagram.com/reel/DgIxLwygzpx/",
          "https://www.instagram.com/reel/Df745HgyFA6/",
          "https://www.instagram.com/reel/Df2vTh8SmgG/",
          "https://www.instagram.com/reel/Dfp3ZRzyZvQ/",
          "https://www.instagram.com/p/DfnZasxFFIA/",
          "https://www.instagram.com/reel/Dfk0sFOyY2T/",
        ],
      },
    },
    {
      id: "logmed",
      nome: "LogMed",
      descricao: "Logística Reversa de Medicamentos: 17 entidades pelo descarte seguro de medicamentos",
      // identidade: fonte Montserrat (zip do LogMed) + logo branco do site logmed.org.br
      logo: "https://logmed.org.br/cdn/uploads/estruturacao/logo_white.svg",
      fonte: "Montserrat",
      fundo: "linear-gradient(160deg, #013A25 0%, #024E32 50%, #036542 100%)",
      cor: "#024E32",
      destaque: "#88BA08",
      destaque2: "#057E53",
      instagram: {
        perfil: "https://www.instagram.com/programalogmed/",
        arroba: "@programalogmed",
        posts: [
          "https://www.instagram.com/p/DgaksQZHVvO/",
          "https://www.instagram.com/reel/DgIrDkigBhn/",
          "https://www.instagram.com/p/Df2hoZ1FLDt/",
          "https://www.instagram.com/p/DfppmQpFJ-X/",
          "https://www.instagram.com/reel/Dfkk1jJgQcx/",
          "https://www.instagram.com/reel/DfSsOi6BAGi/",
          "https://www.instagram.com/reel/DfDNnZZgtxX/",
          "https://www.instagram.com/p/Dd4lLB0FNv2/",
        ],
      },
    },
  ],
};

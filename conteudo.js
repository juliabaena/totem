/* =====================================================================
   CONTEÚDO DO TOTEM — é só editar este arquivo.
   ---------------------------------------------------------------------
   INSTAGRAM: cole o link do post ou reel, entre aspas, seguido de vírgula.
     ex.: "https://www.instagram.com/p/DgcgThUmSyt/",
   O primeiro da lista é o primeiro que aparece no topo da pilha.

   LINKEDIN: no post, clique em "…" > "Copiar link da publicação". O link tem
   um número longo (ex.: ...activity-7533863980243501056...). Cole na lista
   assim:  "urn:li:activity:7533863980243501056",
   (também aceita o endereço do "Incorporar este post", o que vem em src="...")

   IMAGEM PRÓPRIA (opcional): coloque o arquivo na pasta "fotos" e use
     { img: "fotos/nome-do-arquivo.jpg", legenda: "Texto curto" },
   ===================================================================== */

window.TOTEM = {
  titulo: "Sindusfarma nas redes",
  subtitulo: "Toque em uma marca para ver as novidades",
  voltarAoInicioEm: 90,   // segundos sem toque até voltar à tela inicial
  passarSozinhoEm: 8,     // segundos sem toque até a pilha passar sozinha
  painelPassarEm: 6,      // nas páginas de cada rede (ex.: /sindusfarma/instagram/): segundos de cada post

  marcas: [
    {
      id: "sindusfarma",
      nome: "Sindusfarma",
      descricao: "Liderança na indústria farmacêutica, fazendo saúde no Brasil desde 1933",
      // fonte: sindusfarma.org.br/sindusfarma/quem-somos
      sobre: "Maior entidade representativa da indústria farmacêutica instalada no Brasil, reúne empresas nacionais e internacionais de todos os portes, além de fornecedores e prestadores de serviço da cadeia produtiva.",
      numeros: [
        { numero: "1933", texto: "ano de fundação" },
        { numero: "+95%", texto: "do mercado de medicamentos no Brasil" },
        { numero: "100 mil", texto: "empregos diretos gerados" },
      ],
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
        perfil: "https://www.linkedin.com/company/sindusfarma/",
        arroba: "Sindusfarma",
        posts: [
          "urn:li:activity:7533863980243501056", // Cúpula 2027 tem endereço
          "urn:li:activity:7533305320568393729", // agenda da semana em Brasília
          "urn:li:activity:7533186068674940928", // IA e comportamento dos pacientes
          "urn:li:activity:7533137673729753088", // inteligência de mercado e inovação
          "urn:li:activity:7532594198923980800", // Jogos Sindusfarma 2026
          "urn:li:activity:7532092315784404992", // conquista de Renato Benine
          "urn:li:activity:7532055782306267136", // tecnologia e modelos de negócio
          "urn:li:activity:7531827537799376896", // qualidade dos medicamentos
        ],
      },
    },
    {
      id: "videbula",
      nome: "Vide Bula",
      descricao: "Seu guia inteligente no combate à desinformação sobre saúde e a indústria farmacêutica",
      // fonte: videbula.org.br e destaques do Instagram
      sobre: "Uma iniciativa do Sindusfarma. Com base na ciência e na palavra de especialistas, tira dúvidas sobre saúde e medicamentos e separa o que é mito do que é verdade.",
      temas: ["Mitos e verdades", "Saúde", "Medicamentos", "Vacinas", "Antifumo", "Bula digital"],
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
      linkedin: {
        perfil: "https://www.linkedin.com/showcase/videbula/",
        arroba: "Vide Bula",
        posts: [
          "urn:li:activity:7532162458271256576", // games e informação
          "urn:li:activity:7531087129775435776", // hábitos do dia a dia
          "urn:li:activity:7529272388098891776", // Covid-19 ainda circula
          "urn:li:activity:7528547600111939584", // beber água
          "urn:li:activity:7527128237294903296", // obesidade infantil
          "urn:li:activity:7526373228668284928", // cansaço, cabelo e unhas
          "urn:li:activity:7526025911360495617", // escova de dentes no rosto
          "urn:li:activity:7524564238774726656", // câncer de próstata
        ],
      },
    },
    {
      id: "logmed",
      nome: "LogMed",
      descricao: "Logística Reversa de Medicamentos: 17 entidades pelo descarte seguro de medicamentos",
      // fonte: logmed.org.br
      sobre: "Recolhe medicamentos vencidos ou sem uso e suas embalagens em farmácias de mais de 800 cidades. Leve os seus ao ponto de coleta mais próximo.",
      numeros: [
        { numero: "135 mi", texto: "pessoas alcançadas" },
        { numero: "+8 mil", texto: "pontos de coleta" },
        { numero: "4 mil t", texto: "recolhidas em 6 anos" },
      ],
      // identidade: fonte Montserrat (zip do LogMed) + símbolo novo (recortado do ícone enviado em 02/12/2026)
      logo: "logos/logmed-simbolo-branco.png",
      simbolo: "logos/logmed-simbolo-branco.png",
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
      linkedin: {
        perfil: "https://www.linkedin.com/company/programalogmed/",
        arroba: "Programa LogMed",
        posts: [
          "urn:li:activity:7533591524845019137", // 4 mil toneladas recolhidas
          "urn:li:activity:7531072467428265984", // mito ou verdade: descarte
          "urn:li:activity:7528517330662944768", // destino dos medicamentos vencidos
          "urn:li:activity:7526706533724950528", // onde descartar
          "urn:li:activity:7525993739765510144", // 3 mil toneladas recolhidas
          "urn:li:activity:7523474248494096384", // como descartar
          "urn:li:activity:7521300623540219905", // 135 milhões de pessoas
          "urn:li:activity:7518377534942650369", // descarte e meio ambiente
        ],
      },
    },
    {
      id: "nexus",
      soLinks: true,   // só nos links separados (/nexus/instagram/ e /nexus/linkedin/), não entra na versão completa
      nome: "Nexus Sindusfarma",
      descricao: "A primeira feira de negócios do Sindusfarma",
      // fonte: posts da Nexus no Instagram e no LinkedIn
      sobre: "Chega para conectar todo o ecossistema da indústria farmacêutica, reunindo inovação, conhecimento, networking e novas oportunidades de negócios.",
      temas: ["Feira de negócios", "Inovação", "Networking", "Conhecimento"],
      // identidade: azul-marinho e azul elétrico dos posts; logo oficial enviado em 03/12/2026
      logo: "logos/nexus-branco.png",
      logoEscala: 1.8,   // o logo tem o sindusfarma embaixo, então fica mais alto que os outros
      simbolo: "logos/nexus-simbolo-branco.png",
      fonte: "Montserrat",
      fundo: "linear-gradient(160deg, #020A2B 0%, #061E5C 50%, #0B3FA8 100%)",
      cor: "#0A2A78",
      destaque: "#3FA9FF",
      destaque2: "#1D5BFF",
      instagram: {
        perfil: "https://www.instagram.com/nexussindusfarma/",
        arroba: "@nexussindusfarma",
        posts: [
          "https://www.instagram.com/p/Df4VqJVlj2J/",
          "https://www.instagram.com/reel/DfrsDP-pXt_/",
          "https://www.instagram.com/reel/DfpsdR0AiRi/",
          "https://www.instagram.com/p/DfmgCUBFg4k/",
          "https://www.instagram.com/p/DfkYbqYCToq/",
          "https://www.instagram.com/p/DfhSbdmERqn/",
          "https://www.instagram.com/p/DfXSxmXxLu8/",
          "https://www.instagram.com/p/DfUTBxolqHj/",
        ],
      },
      linkedin: {
        perfil: "https://www.linkedin.com/company/nexus-sindusfarma/",
        arroba: "Nexus Sindusfarma",
        posts: [
          "urn:li:activity:7528774689956007937", // condição de lançamento prorrogada
          "urn:li:activity:7526303116980350977", // vendas de ingressos começaram
          "urn:li:activity:7525963959041073155", // conectar o ecossistema
          "urn:li:activity:7525527206312173568", // Sindusfarma na fswk
          "urn:li:activity:7523702191682142209", // integração entre áreas
          "urn:li:activity:7521935316190916609", // grandes transformações
          "urn:li:activity:7520456558695133184", // vem aí a Nexus
        ],
      },
    },
    {
      id: "pes",
      soLinks: true,   // só no link separado /pes/
      nome: "PES · Programa Educacional Sindusfarma",
      descricao: "Programa Educacional Sindusfarma",
      // identidade: logo e materiais enviados em 03/12/2026 (e-mails dos cursos)
      logo: "logos/pes-branco.png",
      simbolo: "logos/pes-simbolo-branco.png",
      fonte: "Lexend",
      fundo: "linear-gradient(160deg, #0A2A3D 0%, #0D4A5A 50%, #118474 100%)",   // azul-petróleo puxando para o verde
      cor: "#0D4A5A",
      destaque: "#F26A2E",   // laranja dos botões
      destaque2: "#C8326B",  // rosa dos botões
      materiais: {
        perfil: "https://sindusfarma.org.br/programa-educacional",   // para onde o QR code leva
        titulo: "Garanta sua vaga",
        textoQR: "Aponte a câmera do celular para ver os cursos e se inscrever",
        posts: [
          // posts 1080x1350 montados a partir dos e-mails dos cursos; coloque novos na pasta fotos/pes
          { img: "fotos/pes/post-1.jpg" },  // Dossiês na ATS (palestrante + datas)
          { img: "fotos/pes/post-2.jpg" },  // Jornada dos Medicamentos (datas)
          { img: "fotos/pes/post-3.jpg" },  // Dossiês na ATS (oficina prática + datas)
          { img: "fotos/pes/post-4.jpg" },  // Jornada dos Medicamentos (desafios do mercado)
        ],
      },
    },
  ],
};

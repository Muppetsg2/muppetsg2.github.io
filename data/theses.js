/*
    ==============================================================================================
    THESES – one entry = one thesis.
    An item in the "Theses" section on the main page, and a subpage: thesis.html?id=…
    The order in the array determines the order on the page (most recent first).
    Fields with empty text ("") are skipped by the page – you can fill them in whenever you like.
    ==============================================================================================
*/

/*
    Template thesis:
    {
        id: "master-thesis",     // unique, no spaces – address: thesis.html?id=master-thesis
        degree: "msc",           // "msc" = master's thesis, "bsc" = engineering thesis
        title: "Some title",
        titlePl: "Jakiś tytuł",  // optionally – original title in Polish
        year: "2026",            // optional – year of defense, e.g., "2026"
        tags: ["Rendering", "Monte Carlo", "PSSMLT", "Path Tracing"],
        abstract: {
            // paragraphs similar to the 'description' field in projects.js; 'en' = site language, 'pl' = optional second tab
            en: [
                "Some text in english.",
            ],
            pl: [
                "Jakiś tekst po polsku."
            ],
        },
        keywords: {
            en: ["Metropolis Light Transport", "PSSMLT", "guided sampling", "light transport", "variance reduction"],
            pl: ["Metropolis Light Transport", "PSSMLT", "próbkowanie prowadzone", "transport światła", "redukcja wariancji"],
        },
        video: {
            // demo video from this page – the browser will pick the first format it is able to play
            webm: "assets/video/engineering-thesis.webm",         // AV1 – smaller file
            mp4: "assets/video/engineering-thesis.mp4",           // H.264 – for browsers without AV1
            poster: "assets/img/theses/engineering-thesis.webp",  // frame visible before playback
            chapters: [
                // Optional – [time, description]; buttons below the video jump to that point
                ["0:00", "Input photo"],
                ["0:10", "Generated maps"],
                ["0:20", "Material preview"],
            ],
        },
        info: {
            // table in the “Thesis” box – any key:value pairs; empty ones will not be displayed
            degree: "MSc",
            university: "",
            faculty: "",
            supervisor: "",
            language: "Polish",
        },
        results: [
            // optionally – "key results" tiles, similar to features in projects
            { title: "Histogram from the bootstrap", icon: "chart", text: "Built from samples the bootstrap phase generates anyway – **no extra cost**." },
            { title: "Still unbiased", icon: "shield", text: "Full, asymmetric **Metropolis–Hastings** correction for every large step." },
            { title: "Three scenes, five seeds", icon: "layers", text: "Cornell Box, Veach Ajar and Sponza at three equal time budgets." },
        ],
        related: [
            // projects: "id" from projects.js / libraries.js = link; { title, note } = name without a link
            { title: "PSSMLT renderer", note: "code not public" },
        ],
    },
*/


export const theses = [
    // Masters
    {
        id: "master-thesis",
        degree: "msc",
        title: "Guided Sampling in Metropolis Rendering Using Illumination Distribution Information",
        titlePl: "Prowadzone próbkowanie w algorytmach Metropolisa z wykorzystaniem informacji o rozkładzie oświetlenia",
        year: "2026",
        tags: ["Rendering", "Monte Carlo", "PSSMLT", "Path Tracing"],
        abstract: {
            en: [
                "In Monte Carlo rendering, a large share of randomly generated light paths carries no significant energy to the image. This leads to high estimator variance, especially in scenes with strong indirect lighting or with light sources visible only through a narrow opening.",
                "The goal of this thesis was to design, implement and experimentally evaluate a simplified mechanism for guiding global mutations in the Primary Sample Space Metropolis Light Transport (PSSMLT) algorithm. The proposed method uses a two-dimensional energy histogram, built at no extra cost from the population of samples already generated in the bootstrap phase and frozen before the actual rendering starts. The histogram drives only the large-step proposal, defensively mixed with a uniform distribution, while the full, asymmetric Metropolis–Hastings correction is kept, which guarantees that the chain stays unbiased.",
                "The method was compared with the baseline PSSMLT variant with a uniform large step and with classic path tracing on three test scenes (Cornell Box, Veach Ajar, Sponza), with three identical render-time budgets and five independent random seeds for each configuration. The main limitation of the method is the lack of directional information in the two-dimensional histogram, which does not guarantee that the full, multi-dimensional energy-carrying path is reconstructed.",
            ],
            pl: [
                "W renderingu opartym na metodach Monte Carlo znaczna część losowo generowanych ścieżek światła nie niesie istotnej energii do obrazu, co prowadzi do wysokiej wariancji estymatora, zwłaszcza w scenach z silnym oświetleniem pośrednim lub źródłami widocznymi jedynie przez wąski otwór.",
                "Celem pracy było opracowanie, implementacja i eksperymentalna ocena uproszczonego mechanizmu prowadzenia globalnych mutacji w algorytmie Primary Sample Space Metropolis Light Transport (PSSMLT). Zaproponowana metoda wykorzystuje dwuwymiarowy histogram energii, budowany bez dodatkowego kosztu z populacji próbek już generowanych w fazie bootstrap i zamrażany przed rozpoczęciem właściwego renderowania; histogram ten steruje wyłącznie propozycją dużego kroku, mieszaną defensywnie z rozkładem jednostajnym, przy zachowaniu pełnej, asymetrycznej korekty Metropolisa–Hastingsa gwarantującej nieobciążoność łańcucha.",
                "Metodę porównano z bazowym wariantem PSSMLT o jednostajnym dużym kroku oraz z klasycznym path tracingiem na trzech scenach testowych (Cornell Box, Veach Ajar, Sponza), przy trzech identycznych budżetach czasu renderowania i pięciu niezależnych ziarnach generatora na każdą konfigurację. Najważniejszym ograniczeniem metody jest brak informacji kierunkowej w dwuwymiarowym histogramie, co nie gwarantuje odtworzenia pełnej, wielowymiarowej ścieżki niosącej energię.",
            ],
        },
        keywords: {
            en: ["Metropolis Light Transport", "PSSMLT", "guided sampling", "light transport", "variance reduction"],
            pl: ["Metropolis Light Transport", "PSSMLT", "próbkowanie prowadzone", "transport światła", "redukcja wariancji"],
        },
        video: null,
        info: {
            degree: "MSc",
            university: "Lodz University Of Technology",
            faculty: "Applied Computer Science - Game and Interactive Systems Technologies",
            supervisor: "",
            language: "Polish",
        },
        results: [
            { title: "Histogram from the bootstrap", icon: "chart", text: "Built from samples the bootstrap phase generates anyway – **no extra cost**." },
            { title: "Still unbiased", icon: "shield", text: "Full, asymmetric **Metropolis–Hastings** correction for every large step." },
            { title: "Three scenes, five seeds", icon: "layers", text: "Cornell Box, Veach Ajar and Sponza at three equal time budgets." },
        ],
        related: [
            { title: "PSSMLT renderer", note: "code not public" },
        ],
    },

    // Engineer
    {
        id: "engineering-thesis",
        degree: "bsc",
        title: "Estimation of physical parameters of objects from photos using differentiable rendering",
        titlePl: "Estymacja parametrów fizycznych obiektów na podstawie zdjęć przy użyciu różniczkowalnego renderingu",
        year: "2025",
        tags: ["PBR", "Neural Network", "U-Net", "CNN"],
        abstract: {
            en: [
                "This engineering thesis focuses on using a neural network to estimate the physical parameters of PBR materials from 2D photos. The parameters considered are colour, the vector perpendicular to the surface (the normal vector), ambient occlusion, metalness, displacement and roughness. To create the input images for the neural network, a console program was developed that uses PBR maps downloaded from a database.",
                "The thesis discusses how the choice of the neural network, the way the input data is generated and the split of the data into training and test sets affect the final result. It aims to show what deep neural networks can do in generating PBR material maps from a single 2D photo, and how they can speed up creating new materials for games, films and 3D modelling, as well as moving materials from the real world into the virtual one.",
            ],
            pl: [
                "Niniejsza praca inżynierska skupia się nad wykorzystaniem sieci neuronowej w estymacji parametrów fizycznych materiałów PBR na podstawie zdjęć 2D. Parametry fizyczne brane pod uwagę to kolor, wektor prostopadły do powierzchni (wektor normalny), okluzja otoczenia, metaliczność, przesunięcie i chropowatość. W celu stworzenia obrazów wejściowych do sieci neuronowej został stworzony program w wersji konsolowej, który wykorzystuje pobrane z bazy danych mapy PBR.",
                "Poruszone zostały kwestie związane z wyborem odpowiedniej sieci neuronowej, odpowiedniego generowania danych wejściowych i odpowiedniego podziału danych na dane testowe i uczące na końcowy efekt działania sieci neuronowej. Praca ma na celu ukazanie możliwości, jakie dają głębokie sieci neuronowe w generowaniu map PBR materiałów na podstawie jednego zdjęcia 2D, a także możliwości przyśpieszenia pracy nad tworzeniem nowych materiałów do gier, filmów, modelowania obiektów 3D oraz przenoszenia materiałów ze świata rzeczywistego do świata wirtualnego.",
            ],
        },
        keywords: {
            en: ["Photos", "PBR", "U-Net", "CNN", "Neural Network"],
            pl: ["Zdjęcia", "PBR", "U-Net", "CNN", "Sieć neuronowa"],
        },
        video: null,
        info: {
            degree: "BSc (Eng.)",
            university: "Lodz University Of Technology",
            faculty: "Applied Computer Science - Game and Computer Simulations Technologies",
            supervisor: "",
            language: "Polish",
        },
        related: [
            { title: "PBREstimationNeuralNetwork", note: "code not public" },
            "pbr-visualiser",
        ],
    },
];

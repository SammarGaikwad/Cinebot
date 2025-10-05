const getRecommendationsBtn = document.getElementById('get-recommendations-btn');
const genreSelect = document.getElementById('genre-select');
const languageSelect = document.getElementById('language-select');
const recommendationsContainer = document.getElementById('recommendations-container');
const noResultsMessage = document.getElementById('no-results-message');

// --- Expanded Movie Dataset ---
const movieDataset = [
    // English: Action
    { title: "The Dark Knight", year: 2008, genre: "Action", language: "English", plot: "Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
    { title: "Mad Max: Fury Road", year: 2015, genre: "Action", language: "English", plot: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland.", posterUrl: "https://m.media-amazon.com/images/M/MV5BN2EwM2I5OWMtMGQyMi00Zjg1LWJkNTctZTdjYTA4OGUwZjMyXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { title: "John Wick", year: 2014, genre: "Action", language: "English", plot: "An ex-hitman comes out of retirement to track down the gangsters that took everything from him.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_SX300.jpg" },
    { title: "Gladiator", year: 2000, genre: "Action", language: "English", plot: "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMDliMmNhNDEtODUyOS00MjNlLTgxODEtN2U3NzIxMGVkZTA1L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
    { title: "Die Hard", year: 1988, genre: "Action", language: "English", plot: "An NYPD officer tries to save his wife and several others taken hostage by German terrorists during a Christmas party.", posterUrl: "https://m.media-amazon.com/images/M/MV5BZjRlNDUxZjAtOGQ4OC00OTNlLTgxNmQtYTBmMDgwZmNmNjkxXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_SX300.jpg" },

    // English: Adventure
    { title: "Jurassic Park", year: 1993, genre: "Adventure", language: "English", plot: "A paleontologist is tasked with protecting a couple of kids after a power failure causes the park's dinosaurs to run loose.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjM2MDgxMDg0Nl5BMl5BanBnXkFtZTgwNTM2OTM5NDE@._V1_SX300.jpg" },
    { title: "Indiana Jones and the Raiders of the Lost Ark", year: 1981, genre: "Adventure", language: "English", plot: "Archaeologist Indiana Jones is hired by the U.S. government to find the Ark of the Covenant before the Nazis.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjA0ODEzMTc1Nl5BMl5BanBnXkFtZTcwODM2MjAxNA@@._V1_SX300.jpg" },
    { title: "Back to the Future", year: 1985, genre: "Adventure", language: "English", plot: "Marty McFly is accidentally sent 30 years into the past in a time-traveling DeLorean.", posterUrl: "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" },
    { title: "Avatar", year: 2009, genre: "Adventure", language: "English", plot: "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting the world he feels is his home.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTYwOTEwNjAzMl5BMl5BanBnXkFtZTcwODc5MTUwMw@@._V1_SX300.jpg" },
    { title: "The Goonies", year: 1985, genre: "Adventure", language: "English", plot: "A group of young misfits discover an ancient map and set out on an adventure to find a legendary pirate's long-lost treasure.", posterUrl: "https://m.media-amazon.com/images/M/MV5BODRlMjRkZGEtZWM2Zi00ZjYxLWE0MWUtMGFhM2EwY2M4MzM2XkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" },
    
    // English: Comedy
    { title: "Superbad", year: 2007, genre: "Comedy", language: "English", plot: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to party goes awry.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTc0NjIyMjA2OF5BMl5BanBnXkFtZTcwMzIxNDE0MQ@@._V1_SX300.jpg" },
    { title: "The Grand Budapest Hotel", year: 2014, genre: "Comedy", language: "English", plot: "The adventures of a legendary concierge at a famous hotel from the fictional Republic of Zubrowka.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMzM5NjU4NDYwMF5BMl5BanBnXkFtZTgwNzU3NzQ0MTE@._V1_SX300.jpg" },
    { title: "Booksmart", year: 2019, genre: "Comedy", language: "English", plot: "On the eve of their high school graduation, two academic superstars realize they should have worked less and played more.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjEzMjcxOTY5OF5BMl5BanBnXkFtZTgwMjYwMDA4NzM@._V1_SX300.jpg" },
    { title: "Shaun of the Dead", year: 2004, genre: "Comedy", language: "English", plot: "A man decides to turn his moribund life around by winning back his ex-girlfriend, reconciling with his mother, and dealing with an entire community that has returned from the dead to eat the living.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTQwNTA2AGA3NF5BMl5BanBnXkFtZTgwOUM5MDUxMDI@._V1_SX300.jpg" },
    { title: "Step Brothers", year: 2008, genre: "Comedy", language: "English", plot: "Two aimless middle-aged losers still living at home are forced against their will to become roommates when their parents marry.", posterUrl: "https://m.media-amazon.com/images/M/MV5BODdlN2JmNWUtYjIxOS00YWRmLWI3NmYtMTI2MzcwOGE5YjcxXkEyXkFqcGdeQXVyNTAyODkwOQ@@._V1_SX300.jpg" },

    // English: Drama
    { title: "The Shawshank Redemption", year: 1994, genre: "Drama", language: "English", plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg" },
    { title: "Fight Club", year: 1999, genre: "Drama", language: "English", plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into something much more.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNDIzNDU0YzEtYzE5Ni00ZjlkLTk5ZjgtNjM3NWE4YzA3Nzk3XkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_SX300.jpg" },
    { title: "Forrest Gump", year: 1994, genre: "Drama", language: "English", plot: "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man with an IQ of 75.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNWIwODRlZTUtY2U3ZS00Yzg1LWJhNzYtMmZiYmEyNmU1NjMzXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" },
    { title: "Parasite", year: 2019, genre: "Drama", language: "English", plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", posterUrl: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg" },
    { title: "Good Will Hunting", year: 1997, genre: "Drama", language: "English", plot: "Will Hunting, a janitor at M.I.T., has a gift for mathematics, but needs help from a psychologist to find direction in his life.", posterUrl: "https://m.media-amazon.com/images/M/MV5BOTI0MzcxMTYtZDVkMy00NjY1LTgyMTYtZmUxN2M3NmQ2NWJhXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg" },

    // ... (adding more for other English genres)
    { title: "The Lion King", year: 1994, genre: "Animation", language: "English", plot: "Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.", posterUrl: "https://m.media-amazon.com/images/M/MV5BYTYxNGMyZTYtMjE3MS00MzNjLWFjNmYtMDk3N2FmM2JiM2M1XkEyXkFqcGdeQXVyNjY5NDU4NDI@._V1_SX300.jpg" },
    { title: "Spirited Away", year: 2001, genre: "Animation", language: "English", plot: "A 10-year-old girl wanders into a world ruled by gods, witches, and spirits, where humans are changed into beasts.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjlmZmI5MDctNDE2YS00YWE0LWE5ZWItZDBhYWQ0NTcxNWRhXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { title: "Spider-Man: Into the Spider-Verse", year: 2018, genre: "Animation", language: "English", plot: "Teen Miles Morales becomes the Spider-Man of his universe, and must join with five spider-powered individuals from other dimensions to stop a threat for all realities.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_SX300.jpg" },
    { title: "WALL·E", year: 2008, genre: "Animation", language: "English", plot: "In the distant future, a small waste-collecting robot inadvertently embarks on a space journey that will ultimately decide the fate of mankind.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTg5NTIzMjQwM15BMl5BanBnXkFtZTcwMjE5MDgxMw@@._V1_SX300.jpg" },
    { title: "Coco", year: 2017, genre: "Animation", language: "English", plot: "Aspiring musician Miguel, confronted with his family's ancestral ban on music, enters the Land of the Dead to find his great-great-grandfather, a legendary singer.", posterUrl: "https://m.media-amazon.com/images/M/MV5BYjQ5NjM0Y2YtNjZkNC00YjBlLWIxNWEtNDg4NjY2YmY5ZWYwXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg" },

    // Hindi: Action
    { title: "Sholay", year: 1975, genre: "Action", language: "Hindi", plot: "A former police officer enlists two outlaws to capture a ruthless bandit who murdered his family.", posterUrl: "https://m.media-amazon.com/images/M/MV5BODdiOTI1ZjctOTkyOC00MDQ4LTljY2YtEzhhZmQyYjFkMGIzXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
    { title: "War", year: 2019, genre: "Action", language: "Hindi", plot: "An Indian soldier is assigned to eliminate his former mentor, who has gone rogue.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNTlmNDMzOWQtY2E5Yy00NDQ3LWE3ZGYtNzk2OTM0NjkxMGU3XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
    { title: "Uri: The Surgical Strike", year: 2019, genre: "Action", language: "Hindi", plot: "Based on the true events of the 2016 surgical strikes conducted by the Indian Army against militant launch pads in Pakistan Occupied Kashmir.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMWU4ZjNlNTQtOGE2MS00NDI0LTg0M2MtMmI1M2E1NDRjN2E6XkEyXkFqcGdeQXVyNjE1OTQ0NjA@._V1_SX300.jpg" },
    { title: "K.G.F: Chapter 1", year: 2018, genre: "Action", language: "Hindi", plot: "In the 1970s, a fiery young man treads a dangerous path to acquire wealth and power, which leads him to the Kolar Gold Fields.", posterUrl: "https://m.media-amazon.com/images/M/MV5BZDNlNzBjMGUtYTA0Yy00OTI2LWJmZjMtODliYmUyYTI0OGFmXkEyXkFqcGdeQXVyODIwMDI1NjM@._V1_SX300.jpg" },
    { title: "Gangs of Wasseypur", year: 2012, genre: "Action", language: "Hindi", plot: "A clash between Sultan and Shahid Khan leads to the expulsion of Khan from Wasseypur, and a bloody, multi-generational feud begins.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTc5NjY4MjUwNF5BMl5BanBnXkFtZTgwODM3NzM5MzE@._V1_SX300.jpg" },
    
    // Hindi: Comedy
    { title: "Hera Pheri", year: 2000, genre: "Comedy", language: "Hindi", plot: "Three unemployed men find the answer to all their money problems when they receive a call from a kidnapper.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNDdkMzlhYzItMWM5My00MzdhLTg4YjUtZWY1M2NhZDMxZDMwXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg"},
    { title: "Andaz Apna Apna", year: 1994, genre: "Comedy", language: "Hindi", plot: "Two slackers competing for the affections of an heiress inadvertently become her protectors from an evil criminal.", posterUrl: "https://m.media-amazon.com/images/M/MV5BZjY2MSKey2EtYWU2Mi00ZmUwLTliZWItYjY5YjY4YjQ4NDZmXkEyXkFqcGdeQXVyNjA5NTA2NjI@._V1_SX300.jpg" },
    { title: "Gol Maal", year: 1979, genre: "Comedy", language: "Hindi", plot: "A man's simple lie to secure his job leads to a series of hilarious complications and cover-ups.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNTA2MTE1MTEtZmYwZC00YjJmLWI4YTUtYWMyMGVmYmE0MTEyXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
    { title: "Stree", year: 2018, genre: "Comedy", language: "Hindi", plot: "In the small town of Chanderi, the menfolk live in fear of an evil spirit named 'Stree' who abducts men at night.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjFhPNTE5OTItMGY0MC00YThhLWI5MDAtYWQ3ZmMxZDA2ZWJhXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
    { title: "Bareilly Ki Barfi", year: 2017, genre: "Comedy", language: "Hindi", plot: "A young woman in a small town in India falls in love with the author of a book, leading to a hunt for the writer with the help of a local press owner.", posterUrl: "https://m.media-amazon.com/images/M/MV5BYzM2Y2QwYmEtYjliYS00YjA3LTlhNDktODZmMzhmY2E2YjU4XkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },

    // Hindi: Drama
    { title: "3 Idiots", year: 2009, genre: "Drama", language: "Hindi", plot: "Two friends are searching for their long lost companion. They revisit their college days and recall memories of their friend.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNTkyOGVjMGEtNmQzZi00NzFlLTljYTEtYmMyYjE2ZmMjOTE3XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
    { title: "Dangal", year: 2016, genre: "Drama", language: "Hindi", plot: "Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTQ4NDA1MDExN15BMl5BanBnXkFtZTgwNjQ5OTU0OTE@._V1_SX300.jpg" },
    { title: "Taare Zameen Par", year: 2007, genre: "Drama", language: "Hindi", plot: "An eight-year-old boy is thought to be a lazy trouble-maker, until the new art teacher has the patience and compassion to discover the real problem behind his struggles in school.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMDhjZWViN2YtMmEwOS00YjkyLWIyMGEtYjA0N2YyNDYwYTQ2XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
    { title: "Queen", year: 2013, genre: "Drama", language: "Hindi", plot: "A Delhi girl from a traditional family sets out on a solo honeymoon after her marriage is called off.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNWYyOWRlOWItMGIyMS00ODE0LTgxMTItODA1MWYxN2Y5YTVjXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
    { title: "Pink", year: 2016, genre: "Drama", language: "Hindi", plot: "When three young women are implicated in a crime, a retired lawyer steps forward to help them clear their names.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNGI1MTI1YTQtY2QwYi00YzUzLTg3NWYtNzExYjESNDFhM2E0XkEyXkFqcGdeQXVyMDkwNTkwNg@@._V1_SX300.jpg" },

    // Marathi: Action
    { title: "Pawankhind", year: 2022, genre: "Action", language: "Marathi", plot: "The story of the historic battle between the Maratha Warrior Baji Prabhu Deshpande and Siddi Masud of Adilshah Sultanate.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNzA5Y2YxNjYtMGM0OS00MTk4LWI3OTEtYjQzNDlmYWM2M2U3XkEyXkFqcGdeQXVyNjE2ODIwNzI@._V1_SX300.jpg" },
    { title: "Farzand", year: 2018, genre: "Action", language: "Marathi", plot: "The story of warrior Kondaji Farzand, who along with 60 warriors, conquered the Panhala fort from the clutches of the Bijapur Sultanate.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjZkY2Y5NjgtY2Y5ZS00NWQ2LWI3NzEtMmY3YmQwZDVmY2RjXkEyXkFqcGdeQXVyNTM3MDMyMDM@._V1_SX300.jpg" },
    { title: "Fatteshikast", year: 2019, genre: "Action", language: "Marathi", plot: "A historical drama depicting the first surgical strike by Chhatrapati Shivaji Maharaj, which he led with a band of 400 soldiers to defeat Shaista Khan.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMzJhNmY1YTItMGIwMi00MDRkLTk5OTYtZWRjNzQ5ZDY0ZDYzXkEyXkFqcGdeQXVyNjE2ODIwNzI@._V1_SX300.jpg" },
    { title: "Mulshi Pattern", year: 2018, genre: "Action", language: "Marathi", plot: "The story of farmers who are forced to sell their lands and then get into the world of crime.", posterUrl: "https://m.media-amazon.com/images/M/MV5BZmVkN2I3YjQtZjFkMi00ZDUxLWI0YzctMmM0YTQxZWM4YjE0XkEyXkFqcGdeQXVyNTM3MDMyMDM@._V1_SX300.jpg" },
    { title: "Sher Shivraj", year: 2022, genre: "Action", language: "Marathi", plot: "The film depicts the story of how Chhatrapati Shivaji Maharaj defeated Afzal Khan with his brilliant tactics.", posterUrl: "https://m.media-amazon.com/images/M/MV5BNTIwYjY0MTYtZDM2My00YjBhLTkxZmYtMWFhYjRjYjVjMDBkXkEyXkFqcGdeQXVyMTA1NjYyMTc4._V1_SX300.jpg" },

    // Marathi: Comedy
    { title: "Ashi Hi Banwa Banwi", year: 1988, genre: "Comedy", language: "Marathi", plot: "Four friends looking for a house pretend to be married couples, with two dressing as women, leading to a series of hilarious situations.", posterUrl: "https://m.media-amazon.com/images/M/MV5BODRmYjEwNzItYjI1OC00MDFiLTg4YjUtMGE4ZGIzN2YyY2ZhXkEyXkFqcGdeQXVyODAzNzUxOTY@._V1_SX300.jpg" },
    { title: "De Dhakka", year: 2008, genre: "Comedy", language: "Marathi", plot: "A dysfunctional family embarks on a journey to Mumbai for their daughter's dance competition, leading to comical situations.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTY3OTczMzA5OV5BMl5BanBnXkFtZTgwNjcwMzE1MjE@._V1_SX300.jpg" },
    { title: "Mumbai-Pune-Mumbai", year: 2010, genre: "Comedy", language: "Marathi", plot: "A girl from Mumbai travels to Pune to meet a prospective groom, and the day they spend together changes their lives.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTQ4NTQ2OTI4N15BMl5BanBnXkFtZTgwNTU1MDYyMjE@._V1_SX300.jpg" },
    { title: "Ventilator", year: 2016, genre: "Comedy", language: "Marathi", plot: "When a respected family elder is put on a ventilator, his extended family gathers at the hospital, leading to a mix of emotions and drama.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTczMDc4MTA3Ml5BMl5BanBnXkFtZTgwODEzODk2OTE@._V1_SX300.jpg" },
    { title: "Zapatlela", year: 1993, genre: "Comedy", language: "Marathi", plot: "The soul of a gangster possesses a doll, which then creates havoc in the life of its new owner.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjA2MzY4NTI0Ml5BMl5BanBnXkFtZTgwNzYwMTE1MjE@._V1_SX300.jpg" },

    // Marathi: Drama
    { title: "Sairat", year: 2016, genre: "Drama", language: "Marathi", plot: "A teenage couple from different castes fall in love, sparking a conflict between their families.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTg0MDIyMzA0MV5BMl5BanBnXkFtZTgwMjg0NDk2OTE@._V1_SX300.jpg" },
    { title: "Natsamrat", year: 2016, genre: "Drama", language: "Marathi", plot: "After he retires, an aging theatre actor and his wife fall upon hard times after their children disrespect and mistreat them.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMjMwNTY4MzU2M15BMl5BanBnXkFtZTgwMzA3OTk2ODE@._V1_SX300.jpg" },
    { title: "Katyar Kaljat Ghusali", year: 2015, genre: "Drama", language: "Marathi", plot: "A clash of two musical families, where the conviction of a classical singer is challenged by the talent of his competitor.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTc2MDYyODEzOF5BMl5BanBnXkFtZTgwODM2NzEyNzE@._V1_SX300.jpg" },
    { title: "Court", year: 2014, genre: "Drama", language: "Marathi", plot: "A protest singer is accused of encouraging a manhole worker to commit suicide through his inflammatory songs.", posterUrl: "https://m.media-amazon.com/images/M/MV5BMTU3MDQ0NTU4N15BMl5BanBnXkFtZTgwOTE1NzM5NDE@._V1_SX300.jpg"},
    { title: "Anandi Gopal", year: 2019, genre: "Drama", language: "Marathi", plot: "The biographical story of Anandi Gopal Joshi, one of the first Indian female doctors, and her supportive husband.", posterUrl: "https://m.media-amazon.com/images/M/MV5BYzExY2EzMjgtMTYwOC00YjBjLTg3ZjctZjIxMzhlZDI0Y2FjXkEyXkFqcGdeQXVyODE5NzE3OTE@._V1_SX300.jpg" },
];


getRecommendationsBtn.addEventListener('click', () => {
    const selectedGenre = genreSelect.value;
    const selectedLanguage = languageSelect.value;
    getMovieRecommendations(selectedGenre, selectedLanguage);
});

// Initial load
window.addEventListener('load', () => {
    getMovieRecommendations(genreSelect.value, languageSelect.value);
});

function getMovieRecommendations(genre, language) {
    recommendationsContainer.innerHTML = '';
    noResultsMessage.classList.add('hidden');

    // 1. Filter movies by the selected genre and language
    const filteredMovies = movieDataset.filter(movie => movie.genre === genre && movie.language === language);

    if (filteredMovies.length < 5) {
         noResultsMessage.querySelector('span').textContent = `We don't have enough ${language} movies for the ${genre} genre to give 5 unique recommendations. Please expand the dataset.`;
         noResultsMessage.classList.remove('hidden');
         
         // Display what we have
         if (filteredMovies.length > 0) {
             displayRecommendations(filteredMovies);
         }
         return;
    }

    // 2. Shuffle the filtered list to get random recommendations
    const shuffledMovies = filteredMovies.sort(() => 0.5 - Math.random());

    // 3. Get the first 5 movies from the shuffled list
    const recommendations = shuffledMovies.slice(0, 5);

    displayRecommendations(recommendations);
}

function displayRecommendations(movies) {
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'card rounded-2xl overflow-hidden shadow-lg flex flex-col';
        
        const placeholderUrl = `https://placehold.co/500x750/1F2937/E5E7EB?text=${encodeURIComponent(movie.title)}`;

        card.innerHTML = `
            <img class="w-full h-96 object-cover" src="${movie.posterUrl}" alt="Poster for ${movie.title}" onerror="this.onerror=null;this.src='${placeholderUrl}';">
            <div class="p-5 flex flex-col flex-grow">
                <div class="flex justify-between items-start">
                     <h3 class="font-bold text-xl mb-2 text-white">${movie.title}</h3>
                     <span class="text-gray-400 text-sm font-medium">${movie.year}</span>
                </div>
                <span class="tag inline-block rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2 self-start">${movie.language} / ${movie.genre}</span>
                <p class="text-gray-300 text-base flex-grow mt-2">${movie.plot}</p>
            </div>
        `;
        recommendationsContainer.appendChild(card);
    });
}

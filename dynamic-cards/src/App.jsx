import React from "react";
import CardComponent from "./CardComponent";

function App() {
  const cardData = [
    {
      id: 1,
      title: "To Kill a Mockingbird",
      description:
        "Harper Lee's classic novel exploring racial injustice in the Deep South.",
      image: "/images/To Kill a Mockingbird.png",
    },
    {
      id: 2,
      title: "1984",
      description:
        "George Orwell's dystopian masterpiece about totalitarianism and surveillance.",
      image: "/images/1984.png",
    },
    {
      id: 3,
      title: "Pride and Prejudice",
      description:
        "Jane Austen's beloved romantic novel centered around manners, upbringing, and marriage.",
      image: "/images/Pride and Prejudice.png",
    },
    {
      id: 4,
      title: "The Great Gatsby",
      description:
        "F. Scott Fitzgerald's portrayal of the Jazz Age and the American Dream.",
      image: "/images/The Great Gatsby.png",
    },
    {
      id: 5,
      title: "Moby-Dick",
      description: "Herman Melville's epic tale of obsession and revenge at sea.",
      image: "/images/Moby-Dick.png",
    },
    {
      id: 6,
      title: "Harry Potter and the Sorcerer's Stone",
      description:
        "J.K. Rowling's magical tale of a young wizard at Hogwarts School of Witchcraft and Wizardry.",
      image: "/images/Harry Potter and the Sorcerer's Stone.png",
    },
    {
      id: 7,
      title: "The Hobbit",
      description:
        "J.R.R. Tolkien's adventure of Bilbo Baggins and his journey to the Lonely Mountain.",
      image: "/images/The Hobbit.png",
    },
    {
      id: 8,
      title: "The Catcher in the Rye",
      description:
        "J.D. Salinger's story of teenage rebellion and alienation.",
      image: "/images/The Catcher in the Rye.png",
    },
    {
      id: 9,
      title: "The Lord of the Rings",
      description:
        "J.R.R. Tolkien's epic fantasy trilogy of Middle-earth and the quest to destroy the One Ring.",
      image: "/images/The Lord of the Rings.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white px-6 py-10 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-center mb-10 text-orange-600">
        Famous Books
      </h1>

     
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-7xl">
        {cardData.map((card) => (
          <CardComponent
            key={card.id}
            title={card.title}
            description={card.description}
            image={card.image}
          />
        ))}
      </div>
    </div>
  );
}

export default App;

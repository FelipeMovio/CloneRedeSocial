import "./App.css";
import Sidebar from "./components/Sidebar";
import Search from "./components/Search";
import Tweet from "./components/Tweet";
import TwitterForm from "./components/TwitterForm";
import { v4 } from "uuid";
import { getAvatar, getRandomImage } from "./utils/generateImages";
import { useEffect, useState } from "react";

function App() {
  const [tweets, setTweets] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      addTweetsAutomatic();
    }, 5000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addTweetsAutomatic() {
    const randomTweets = [
      "A vida é como um sorvete, aproveite antes que derreta! 🍦",
      "Se você acha que está tendo um dia ruim, lembre-se: até o Wi-Fi precisa de um tempo para se conectar. 😂",
      "Acordei hoje e decidi que vou ser a melhor versão de mim mesmo. Ou pelo menos a versão que não esquece o café. ☕️",
      'Por que as pessoas dizem "dormir como um bebê"? Bebês acordam a cada duas horas! 😴',
      "Se a vida te der limões, faça uma limonada. Se a vida te der abacaxis, faça uma piña colada! 🍹",
      "A única coisa que me impede de ser uma pessoa matinal é a noite. 🌙",
      "Se você não consegue encontrar o seu caminho, lembre-se: até o GPS precisa de uma atualização de vez em quando! 📍",
      "A melhor parte de acordar é saber que você pode voltar a dormir mais tarde. 😌",
      "A vida é curta. Sorria enquanto você ainda tem dentes! 😁",
      "Se você acha que a tecnologia é complicada, tente explicar a sua avó como usar o WhatsApp! 📱",
      'Hoje acordei decidido a ser produtivo... e então a Netflix disse: "Tem novo episódio" 📺',
      "Minha relação com a academia: Todo dia eu vou. Na minha cabeça. 💪",
      "Se o silêncio é dourado, por que meu cachorro prefere latir às 3 da manhã? 🐶",
      "Autoafirmação do dia: Sou tão inteligente que até meu telefone me pede para desbloquear ele. 📱",
      "A lógica da minha dieta: Se ninguém viu você comer, as calorias não contam. 🍪",
    ];
    const randomTweet =
      randomTweets[Math.floor(Math.random() * randomTweets.length)];
    addNewTweet(randomTweet, Math.random() > 0.7);
  }

  function addNewTweet(content, includeImage = false) {
    const newTweet = {
      id: v4() /* biblioteca uuid */,
      name: "User",
      username: `user${Math.floor(Math.random() * 1000)}`,
      avatar: getAvatar(`user${Math.floor(Math.random() * 1000)}@email.com`),
      content,
      time: new Date().toLocaleString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      image: includeImage ? getRandomImage() : null,
      likes: 0,
      retweets: 0,
      comments: 0,
    };
    setTweets((prevTweets) => [newTweet, ...prevTweets]);
  }

  return (
    <div className="flex mx-auto max-w-7xl">
      <Sidebar />
      <main className="flex-grow border-l border-r border-gray-700 max-w-xl">
        <header className="sticky top-0 z-10 bg-gray-900 bg-opacity-80 backdrop-blur-sm">
          <h2 className="px-4 py-3 text-xl font-bold">For You</h2>
        </header>
        <TwitterForm
          onTweet={(content) => addNewTweet(content, Math.random() > 0.6)}
        />
        <div>
          {tweets.map((tweet) => (
            <Tweet key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </main>
      <aside className="hidden xl:block w-80 px-4">
        <Search />
      </aside>
    </div>
  );
}

export default App;

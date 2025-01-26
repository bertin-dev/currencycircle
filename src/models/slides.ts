export interface Slide {
    id: string;
    title: string;
    description: string;
    image: any; // Vous pouvez utiliser `ImageSourcePropType` si les images proviennent de `require` ou `import`.
}

const slides: Slide[] = [
    {
        id: "1",
        title: "You control your Bid or Offer Rate",
        description: "Join the marketplace, connect with ordinary people and swap your currency hassle-free",
        image: require("../../assets/images/slideone.png"),
    },
    {
        id: "2",
        title: "You control your Bid or Offer Rate",
        description: "Join the marketplace, connect with ordinary people and swap your currency hassle-free",
        image: require("../../assets/images/slidetwo.png"),
    },
    {
        id: "3",
        title: "You control your Bid or Offer Rate",
        description: "Join the marketplace, connect with ordinary people and swap your currency hassle-free",
        image: require("../../assets/images/slideone.png"),
    },
    {
        id: "4",
        title: "You control your Bid or Offer Rate",
        description: "Join the marketplace, connect with ordinary people and swap your currency hassle-free",
        image: require("../../assets/images/slidetwo.png"),
    },
];

export default slides;

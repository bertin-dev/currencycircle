export interface Slide {
    id: string;
    title: string;
    description: string;
    image: any; // Vous pouvez utiliser `ImageSourcePropType` si les images proviennent de `require` ou `import`.
}

const slides: Slide[] = [
    {
        id: "1",
        title: "you_control_your_bid_or_offer_rate",
        description: "Join_marketplace_connect_with_ordinary",
        image: require("../../assets/images/slideone.png"),
    },
    {
        id: "2",
        title: "you_control_your_bid_or_offer_rate",
        description: "Join_marketplace_connect_with_ordinary",
        image: require("../../assets/images/slidetwo.png"),
    }
];

export default slides;

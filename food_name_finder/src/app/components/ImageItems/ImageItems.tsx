import backgroundImage from "@/assets/bg/freepik__a-vibrant-background-featuring-a-burger-churros-cr__80328.jpeg";
import backgroundImage2 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80321.jpeg";
import backgroundImage3 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80322.jpeg";
import backgroundImage4 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80323.jpeg";
import backgroundImage5 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80324.jpeg";
import backgroundImage6 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80325.jpeg";
import backgroundImage7 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80326.jpeg";
import backgroundImage8 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80327.jpeg";
import backgroundImage9 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80329.jpeg";
import backgroundImage10 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80330.jpeg";
import backgroundImage11 from "@/assets/bg/freepik__the-style-is-candid-image-photography-with-natural__80331.jpeg";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ImageItems() {
  const [item] = useState([
    backgroundImage,
    backgroundImage2,
    backgroundImage3,
    backgroundImage4,
    backgroundImage5,
    backgroundImage6,
    backgroundImage7,
    backgroundImage8,
    backgroundImage9,
    backgroundImage10,
    backgroundImage11,
  ]);
  const [current_index, setIndex] = useState(0);
  useEffect(() => {
    const track_interval = setInterval(() => {
      setIndex((current_index) => {
        if (item.length == current_index + 1) {
          return 0;
        }

        return (current_index += 1);
      });
    }, 10000);
    return () => clearInterval(track_interval);
  }, [item]);
  return (
    <div className="w-full absolute bg-amber-400 h-full">
      {item.map((item, index) => {
        return (
          <Image
            key={index}
            src={item}
            alt={`background-${index}`}
            priority
            fill
            style={{
              transition: "1s",
              opacity: current_index == index ? 1 : 0,
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
        );
      })}
    </div>
  );
}

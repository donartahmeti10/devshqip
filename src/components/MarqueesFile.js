import { cn } from "../lib/utils";
import Marquee from "./Marquee";
import img1 from "../assets/img1.svg"
import img2 from "../assets/img2.svg"
import img3 from "../assets/img3.svg"


const reviews = [
    {
    name: "Naim Kurtaj",
    username: "PowerFN",
    body: "Falë ekipit, faqja jonë e 'Power FN' rriti vizibilitetin dhe morëm më shumë pyetje nga klientët.",
    img:img1,
  },
  {
    name: "Alban Shala",
    username: "GartenWelt",
    body: "Website-i i ri për 'GartenWelt' na ndihmoi të vendosim imazhin profesionist në treg.",
    img: img3,
  },
  {
    name: "Ardian Krasniqi",
    username: "Neubauvio",
    body: "Me faqen e re për 'Neubauvio' morëm më shumë oferta ndërtimi dhe kontakte të reja.",
    img: img2,
  },
 {
    name: "Naim Kurtaj",
    username: "PowerFN",
    body: "Falë ekipit, faqja jonë e 'Power FN' rriti vizibilitetin dhe morëm më shumë pyetje nga klientët.",
    img:img1,
  },
  {
    name: "Alban Shala",
    username: "GartenWelt",
    body: "Website-i i ri për 'GartenWelt' na ndihmoi të vendosim imazhin profesionist në treg.",
    img: img3,
  },
  {
    name: "Ardian Krasniqi",
    username: "Neubauvio",
    body: "Me faqen e re për 'Neubauvio' morëm më shumë oferta ndërtimi dhe kontakte të reja.",
    img: img2,
  },
];
const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);
const ReviewCard = ({ img, name, username, body }) => {
  return (
    <figure
      className={cn(
        "relative w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-2">
<img
  src={img}
  alt=""
  className="w-8 h-8 rounded-full object-cover"
/>        <div className="flex flex-col">
          <figcaption className="text-sm  font-medium text-black">
            {name}
          </figcaption>
          <p className="text-xs font-medium text-black">{username}</p>
        </div>
      </div>
      <blockquote className="mt-2 text-xs">{body}</blockquote>
    </figure>
  );
};
const MarqueesFile = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-background py-20 md:shadow-xl">
      <Marquee pauseOnHover className="[--duration:20s]">
        {firstRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <Marquee reverse pauseOnHover className="[--duration:20s]">
        {secondRow.map((review) => (
          <ReviewCard key={review.username} {...review} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white dark:from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white dark:from-background"></div>
    </div>
  );
};
export default MarqueesFile;
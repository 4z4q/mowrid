import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@radix-ui/react-hover-card";

const page = () => {
  return (
    <HoverCard>
      <HoverCardTrigger className="w-80 flex items-center justify-center p-4">
        TEST
      </HoverCardTrigger>
      <HoverCardContent className="w-80 p-4">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Inventore natus
        laudantium blanditiis nisi distinctio, architecto atque rerum voluptate
        enim. Nemo praesentium, soluta velit facere ducimus nam eius cupiditate
        ex fugit.
      </HoverCardContent>
    </HoverCard>
  );
};

export default page;

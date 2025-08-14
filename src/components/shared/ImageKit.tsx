"use client";
import { Image } from "@imagekit/next";
import { useState } from "react";
const ImageKit = () => {
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  return (
    <Image
      urlEndpoint="https://ik.imagekit.io/masterskodr"
      src="default-image.jpg?updatedAt=1741907863619"
      width={500}
      height={500}
      alt="Picture of the author"
      loading="lazy"
      />
  );
};

export default ImageKit;

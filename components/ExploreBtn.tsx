import Link from "next/link";
import Image from "next/image";


const ExploreBtn = () => {
  
  return (
    <Link href="#events" id="explore-btn" className="mt-7 mx-auto">
        Explore Events
        <Image src="/icons/arrow-down.svg" alt="arrow-down" width={24} height={24} />
    </Link>
  )
}

export default ExploreBtn
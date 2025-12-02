import Image from "next/image";

export default function Hero(){
    return (
        <div>
            <Image src={'/images/Elegant_Background-2.jpg'} alt="hero" width={1920} height={1080} className="h-50 md:h-60 mb-4" />
        </div>
    )
}
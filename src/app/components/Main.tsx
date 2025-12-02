import Image from "next/image";

export default function Main(){
    return (
        <div className="flex flex-wrap gap-4 mb-2">
            <div className="flex w-50vw gap-2">
                <div className="p-2">
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore placeat autem enim rem et doloribus, totam provident odio odit hic. Temporibus, fugiat ab accusamus perspiciatis qui hic quam voluptatem non!</p>
                    <Image src={'/images/me_elvehavn.jpg'} alt="me in Elvehavn" width={900} height={900} className="w-80 lg:w-100 rounded-full py-2 md:py-4 ml-auto mr-auto" />
                    </div>
                <div className="p-2">
                    <div className="min-h-50">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt iste error fuga doloribus harum ipsa dicta laboriosam unde, pariatur velit iure sequi nulla eum distinctio numquam sunt eveniet, eaque aliquid.</p>
                    </div>
                    <div className="min-h-50">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt iste error fuga doloribus harum ipsa dicta laboriosam unde, pariatur velit iure sequi nulla eum distinctio numquam sunt eveniet, eaque aliquid.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
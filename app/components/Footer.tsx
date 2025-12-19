import Image from "next/image";
import Ancestry from '../../public/logos/ancestry.png';
import Q90 from '../../public/logos/q90.png';
import Accountix from '../../public/logos/accountix.png';
import BYU from '../../public/logos/byu.png';
//import LeivaTech from '../../../public/logos/LTLogo.png';
import LeivaTech from '../../public/logos/LTLogo.png';


const logos = [
    { text: "Ancestry", src: { Ancestry } },
    { text: "Q90", src: { Q90 } },
    { text: "Accountix", src: { Accountix } },
    { text: "Brigham Young University", src: { BYU } },
    { text: "Leiva Tech", src: { LeivaTech } },
];

export default function Footer() {
    return (
        <footer className="bg-gray-900 py-6">
            <div className="flex flex-nowrap justify-center items-center gap-6 overflow-x-auto p-6 bg-gray-100 rounded-lg">
                <Image
                    src={BYU}
                    alt="byu.edu"
                    width={120}
                    height={60}
                    className="max-h-12 object-contain"
                />
                <Image
                    src={Ancestry}
                    alt="Ancestry.com"
                    width={120}
                    height={60}
                    className="max-h-12 object-contain"
                />
                <Image
                    src={Q90}
                    alt="Q90.com"
                    width={120}
                    height={60}
                    className="max-h-12 object-contain"
                />
                <Image
                    src={Accountix}
                    alt="Accountix.com"
                    width={120}
                    height={60}
                    className="max-h-12 object-contain"
                />
                <Image
                    src={LeivaTech}
                    alt="LeivaTech.com"
                    width={120}
                    height={60}
                    className="max-h-12 object-contain"
                />
            </div>


        </footer>
    );
}
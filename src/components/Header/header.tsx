import Link from 'next/link'
import React from 'react'
import Menu from '../Menu'
import MobileMenu from '../MobileMenu'
import { nextFetch } from '@/utils/nextFetch'
import Image from 'next/image'

interface Logo {
    title: string | null;
    description: string | null;
    url: string | null;
}
interface MenuItem {
    id: number;
    name: string | null;
    link: string;
}

interface HeaderData {
    logo: Logo;
    menu: MenuItem[];
    contact_btn: {
        name: string | null;
        link: string;
    };
    call: {
        phone: string | null;
        link: string;
        icon: string | null;
    },
    whatsapp: {
        link: string;
        icon: string | null;
    }
}

const Header = async () => {

    const header: HeaderData = await nextFetch('/header');

    const data = header;

    return (
        <header className='bg-background sticky top-0 z-10 min-h-[53px] flex items-center justify-center'>
            <div className="container mx-auto px-3">
                <div className="flex items-center justify-between h-10 md:h-auto">
                    <Link href={'/'} className='block w-[120px] md:w-[150px]'>
                        <span className="block pb-[calc(90/336*100%)] w-[120px] bg-contain bg-no-repeat bg-center relative">
                            {
                                data?.logo?.url ? <Image src={data?.logo?.url ?? '/logo'} alt={data?.logo?.title || 'Logo'} fill /> : null
                            }
                        </span>
                    </Link>
                    <Menu menu={data?.menu} contact_btn={data?.contact_btn} />
                    <MobileMenu menu={data?.menu} contact_btn={data?.contact_btn} />
                </div>
            </div>
        </header>
    )
}

export default Header
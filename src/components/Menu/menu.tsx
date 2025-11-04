"use client"
import Link from 'next/link'
import React from 'react'
import Button from '../Button'
import { usePathname } from 'next/navigation'
import Icon from '../Icon'

type apartments = {
    id: number | null;
    name: string | null;
    link: string;
    location: string | null;
}

type districts = {
    id: number
    name: string | null
    link: string
}

type Props = {
    menu: {
        id: number
        name: string | null
        link: string
        districts?: districts[]
        apartments?: apartments[]
    }[],
    contact_btn: {
        link: string;
        name: string | null;
    };
}

const Menu = (props: Props) => {
    const { menu, contact_btn } = props
    const pathname = usePathname()
    return (
        <div className="hidden md:flex items-center justify-end">
            {
                menu.map((item) => (
                    <div key={item?.id} className='group relative'>
                        <Link
                            style={pathname === item?.link ? {color: 'var(--color-primary)'} : {}} 
                            href={item?.link} 
                            className='block text-foreground font-small px-3 py-6 hover:text-primary text-xs font-bold uppercase'
                        >
                            {item.name}
                        </Link>
                        {
                            item?.districts && item?.districts?.length > 0 ? (
                                <>
                                    <span className='absolute left-1/2 -translate-1/2 rotate-45 top-full w-3 h-3 bg-border z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible hover:opacity-100 hover:visible transition-opacity rounded-[3px]' />
                                    <div className="absolute top-full right-0 bg-background min-w-[200px] z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible hover:opacity-100 hover:visible transition-opacity flex flex-col py-3 px-0 border border-border rounded">
                                        {item?.districts.map((district) => (
                                            <Link 
                                                href={district?.link} 
                                                key={district?.id}
                                                className='px-4 py-2 text-foreground hover:bg-shade text-xs uppercase font-bold hover:text-foreground'
                                            >
                                                {district?.name}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : null

                        }
                        {
                            item?.apartments && item?.apartments?.length > 0 ? (
                                <>
                                    <span className='absolute left-1/2 -translate-1/2 rotate-45 top-full w-3 h-3 bg-border z-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible hover:opacity-100 hover:visible transition-opacity rounded-[3px]' />
                                    <div className="absolute top-full right-0 bg-background min-w-[240px] z-10 opacity-0 invisible group-hover:opacity-100 group-hover:visible hover:opacity-100 hover:visible transition-opacity flex flex-col py-3 px-0 border border-border rounded">
                                        {item?.apartments.map((apartment) => (
                                            <Link 
                                                href={apartment?.link} 
                                                key={apartment?.id}
                                                className='px-4 py-2 text-foreground hover:bg-shade text-xs uppercase font-bold hover:text-foreground flex items-center'
                                            >
                                                {apartment?.name} <span className='text-[10px] ms-auto font-medium'>{apartment?.location}</span>
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            ) : null

                        }
                    </div>
                ))
            }
            <Button variant='primary' size='md' as='a' href={contact_btn?.link} className='ms-4 !px-6 !rounded-full'>
                {contact_btn?.name}
            </Button>
            
            {/* <Button variant='primary' size='md' as='a' href={whatsapp?.link} className='ms-4 !px-1 !rounded-full'>
                <Icon icon={whatsapp?.icon || 'call'} color="currentColor" size={24} />
            </Button> */}
        </div>
    )
}

export default Menu
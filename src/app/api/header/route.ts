import { NextResponse } from 'next/server'
 
export async function GET() {
    const data = {
        logo: {
            url: '/logo.svg',
            title: 'Veega Land',
            description: 'Dream Homes, Real Living'
        },
        menu: [
            {
                id: 1,
                name: 'Home',
                link: '/',
                districts: [],
                apartments: []
            },
            { 
                id: 2,
                name: 'About', 
                link: '/about',
                districts: [],
                apartments: []
            },
            { 
                id: 3,
                name: 'Locations', 
                link: '/locations',
                districts: [
                    {
                        id: 1,
                        name: 'Kochi',
                        link: '/locations/kochi',
                    },
                    {
                        id: 2,
                        name: 'Thrissur',
                        link: '/locations/thrissur'
                    },
                    {
                        id: 3,
                        name: 'Kozhikode',
                        link: '/locations/kozhikode'
                    },
                    {
                        id: 4,
                        name: 'Trivandrum',
                        link: '/locations/trivandrum'
                    },
                ],
                apartments: []
            },
            {
                id: 4,
                name: 'Apartments', 
                link: '/apartments',
                districts: [],
                apartments: [
                    {
                        id: 1,
                        name: 'Flora',
                        link: '/apartments/flora',
                        location: 'Edappally'
                    },
                    {
                        id: 2,
                        name: 'Casabella',
                        link: '/apartments/casabella',
                        location: 'Kakkanad'
                    },
                    {
                        id: 3,
                        name: 'Queens Park',
                        link: '/apartments/queens-park',
                        location: 'Edappally'
                    },
                    {
                        id: 4,
                        name: 'Green Heights',
                        link: '/apartments/green-heights',
                        location: 'Thrippunithura'
                    },
                    {
                        id: 5,
                        name: 'Green Fort',
                        link: '/apartments/green-fort',
                        location: 'Thrippunithura'
                    },
                    {
                        id: 6,
                        name: 'MayBell',
                        link: '/apartments/mayBell',
                        location: 'Thrikkakara'
                    },
                    {
                        id: 7,
                        name: 'Elanza',
                        link: '/apartments/elanza',
                        location: 'Kuriachira'
                    },
                    {
                        id: 8,
                        name: 'Symphony',
                        link: '/apartments/symphony',
                        location: 'Chevayur'
                    },
                    {
                        id: 9,
                        name: 'Green Capitol',
                        link: '/apartments/green-capitol',
                        location: 'Akkulam'
                    }
                ]
            }
        ],
        contact_btn: {
            name: 'Contact', 
            link: '/contact'
        },
        call: {
            phone: '+91 9746774444',
            link: 'tel:+919746774444',
            icon: 'call'
        },
        whatsapp: {
            link: 'https://api.whatsapp.com/send?phone=+91 9746774444&text=Please%20send%20all%20your%20project%20details.',
            icon: 'whatsapp'
        }
    }
  return NextResponse.json(data, { status: 200 })
}
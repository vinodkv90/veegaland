import { NextResponse } from 'next/server'
 
export async function GET() {
    const data = {
        widgets: [
            {
                widget_type: 'home_banner',
                data: [
                    {
                        logo: '/apartments/flora.png',
                        title: 'Flora Apartments',
                        subtitle: 'Experience Comfort and Convenience in the Heart of the City',
                        description: 'Discover modern living at Flora Apartments, where style meets functionality. Enjoy spacious layouts, top-notch amenities, and a prime location that puts you close to everything you need.',
                        button_text: 'Explore Now',
                        button_link: '/apartments/flora',
                        district: 'Kochi',
                        location: 'Edapally',
                        status: 'New Launch',
                        k_rera_registration_no: 'K-RERA/PRI/ERN/097/2025',
                    },
                    {
                        logo: '/apartments/casabella.png',
                        title: 'Casabella Apartments',
                        subtitle: 'Experience Comfort and Convenience in the Heart of the City',
                        description: 'Discover modern living at Flora Apartments, where style meets functionality. Enjoy spacious layouts, top-notch amenities, and a prime location that puts you close to everything you need.',
                        button_text: 'Explore Now',
                        button_link: '/apartments/flora',
                        district: 'Kochi',
                        location: 'Thrikkakara',
                        status: 'New Launch',
                        k_rera_registration_no: 'K-RERA/PRI/ERN/097/2025',
                    },
                    {
                        logo: '/apartments/symphony.png',
                        title: 'Symphony Apartments',
                        subtitle: 'Experience Comfort and Convenience in the Heart of the City',
                        description: 'Discover modern living at Flora Apartments, where style meets functionality. Enjoy spacious layouts, top-notch amenities, and a prime location that puts you close to everything you need.',
                        button_text: 'Explore Now',
                        button_link: '/apartments/flora',
                        district: 'Calicut',
                        location: 'Chevayur',
                        status: 'Sample apartment ready',
                        k_rera_registration_no: 'K-RERA/PRI/ERN/097/2025',
                    }
                ],
                enable_component: true
            }
        ]
    }
    return NextResponse.json(data, { status: 200 })
}
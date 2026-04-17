const HYGRAPH_URL = process.env.NEXT_PUBLIC_HYGRAPH_URL;

export interface HygraphNewArrival {
  id: string;
  name: string;
  badge: string;
  image: {
    url: string;
  };
}

const NEW_ARRIVALS_QUERY = `
  query GetNewArrivals {
    newArrivals {
      id
      name
      badge
      image {
        url
      }
    }
  }
`;

export async function fetchNewArrivals(): Promise<HygraphNewArrival[]> {
  if (!HYGRAPH_URL || HYGRAPH_URL.includes('YOUR_HYGRAPH')) {
    console.warn('Hygraph URL not configured. Using empty array.');
    return [];
  }

  try {
    const res = await fetch(HYGRAPH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: NEW_ARRIVALS_QUERY }),
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`Hygraph fetch failed: ${res.status} ${res.statusText}`);
      return [];
    }

    const json = await res.json();
    
    if (json.errors) {
      console.error('Hygraph GraphQL errors:', json.errors);
      return [];
    }

    return json.data?.newArrivals ?? [];
  } catch (error) {
    console.error('Error fetching from Hygraph:', error);
    return [];
  }
}

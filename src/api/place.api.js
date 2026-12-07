import { api } from './api'; // 👈 ВАЖНО: Импортирай api тук!

export const create = async (place) =>{
    const result =await api.post("/places",place)
        console.log("Current Headers:", api.defaults.headers.common);

    return result.data;
}

export const getAll = async () =>{
    const  result = await api.get("/places");

    return result.data;
}


// ✅ GET BY ID (The one you asked for)
export const getById = async (placeId) => {
    const result = await api.get("/places", {
        // Supabase REST API syntax to filter by ID
        params: { id: `eq.${placeId}` }, 
    });

    // Supabase returns an array, so we grab the first item.
    // If it doesn't exist, we return null.
    return result.data[0] ?? null; 
}

// ✅ PUT/PATCH (Update - Needed for Edit Screen)
export const update = async (placeId, place) => {
    const result = await api.patch("/places", place, {
        params: { id: `eq.${placeId}` },
    });
    return result.data;
}

// ✅ DELETE (Needed for Delete Button)
export const remove = async (placeId) => {
    const result = await api.delete("/places", {
        params: { id: `eq.${placeId}` },
    });
    return result.data;
}

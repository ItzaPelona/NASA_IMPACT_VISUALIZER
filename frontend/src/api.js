export async function fetchAsteroid(asteroidId) {
    try{
        const res = await fetch('/api/asteroid/${id}');
        return await res.json();
    }catch(err){
        console.error(err);
        return {error: "Failed to fetch asteroid"};
    }
}

export async function simulateImpact(payload){
    try{
        const res = await fetch('api/impact-simulate', {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(payload)
        });
        return await res.json();
    }catch(err){
        console.error(err);
        return {error: "Failed to simulate impact"};
    }
}
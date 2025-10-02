import React from "react";
import {fetchAsteroid, simulateImpact} from "../api";

export default function ScenarioControl() {
    const [asteroidId, setAsteroidId] = React.useState("");
    const [result, setResult] = React.useState(null);

    const handleAsteroidFetch = async (e) => {
        e.preventDefault();
        const data = await fetchAsteroid(asteroidId);
        setResult(data);
    };

    /*
        handle impact simulation in water

        heat absorbed by water = Qwater = mwater * cwater * ΔT
        where:
        mwater = mass of water affected (kg)
        cwater = specific heat capacity of water (J/kg·°C) // approximately 4184 J/kg·°C
        ΔT = change in temperature (°C)

        evaporation energy = Qevap = mevap * Lv
        where:
        mevap = mass of water evaporated (kg)
        Lv = latent heat of vaporization (J/kg) // approximately 2.26X10^6 J/kg for water

        total energy absorbed by water = Qtotal = Qwater + Qevap
        kinetic energy of asteroid = KE = 0.5 * mass * velocity^2

    */

    const handleImpactSimulationWater = async (e) => {
        e.preventDefault();

        const data = await simulateImpact({

            mwater : 1e6, // mass of water affected (kg)
            cwater : 4184, // specific heat capacity of water (J/kg·°C)
            deltaT : 100, // change in temperature (°C)
    
            Qwater : mwater * cwater * deltaT,

            mevap : 1e5, // mass of water evaporated (kg)
            Lv : 2.26e6, // latent heat of vaporization (J/kg)

            Qevap : mevap * Lv,
    
            Qtotal : Qwater + Qevap,

            mass : 1e12, // mass of asteroid (kg)
            velocity : 1e4, // velocity of asteroid (m/s)
    
            KE : 0.5 * mass * velocity ** 2,
        });


        setResult({ data });
    };

    return (
        <div>
            <form onSubmit={handleAsteroidFetch}>
                <label >Asteroid ID: </label>

                <input 
                    value={asteroidId}
                    onChange={(e) => setAsteroidId(e.target.value)}
                    style={{margin: "0 1rem"}}
                />

                <button type="submit">Fetch</button>
            </form>

            <button onClick={handleImpactSimulationWater} style={{marginTop: "1rem"}}>
                Run Impact Simulation (On water)
            </button>

            {result && (
             <pre style={{marginTop: "1rem", background:"#f4f4f4", padding: "1rem"}}>{JSON.stringify(result, null, 2)}</pre>   
            )}
        </div>
    );

}

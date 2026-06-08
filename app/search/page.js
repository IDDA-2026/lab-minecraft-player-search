"use client";
import { useState } from "react";
export default function SearchPage(){
    const[username, setUsername]=useState("");
    const[player, setPlayer]=useState(null);
    const[error, setError]=useState(false);
    const handleSearch = async () => { 
        setError(false);
        setPlayer(null);
        if (!username) return;
        try {
            const response = await fetch(`https://mc-api.io/profile/${username}/java`);
            if (!response.ok) {
                setError(true);
                return;
            }

            const data = await response.json();
            setPlayer(data); 
            
        } catch (err) {
            setError(true); 
        }
     };
   return (
        <div className="page-container">
                <div className="search-box">
                <input 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)} 
                    placeholder="Enter Minecraft username"
                    className="search-input"
                />
                
                <button 
                    onClick={handleSearch}
                    className="search-button"
                >
                    Search
                </button>
            </div>

            {error && <p className="search-error">Player not found. Please try again!</p>}
            
            {player && (
                <div className="player-card">
                    <h2 className="player-name">Name: {player.name}</h2>
                    <p className="player-uuid">UUID: {player.uuid}</p>
                    
                    {player.decodedTexture?.textures?.SKIN?.url && (
                        <img 
                            src={player.decodedTexture.textures.SKIN.url} 
                            alt={`${player.name}'s Minecraft Skin`} 
                            className="player-skin"
                        />
                    )}
                </div>
            )}
            
        </div>
    );
}

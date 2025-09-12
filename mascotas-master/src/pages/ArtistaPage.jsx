import React, { useEffect } from 'react'
import ArtistCard from '../components/basics/ArtistCard';
import Api from"../pages/Api"

function ArtistaPage() {
  return (
    <>
        <h1>Artista</h1>
        <ArtistCard/>
        <Api/>
    </>
    
  );

}

export default ArtistaPage;

import React, { Component } from 'react'

class Header extends Component{
    render(){
        return(
        <header className="app-header">
            <h1>Playlist Section</h1>
            <nav aria-label="Navegación principal">
                <ul className="nav-list">
                    <li>
                        <a href="#inicio">Inicio</a>
                    </li>
                    <li>
                        <label className="visually-hidden" htmlFor="song-search">Buscar canciones</label>
                        <input  id="song-search" 
                                type="search" 
                                placeholder="Buscar canciones..." 
                                className="search"></input>
                    </li>
                </ul>
            </nav>
        </header>
        )
    }
}
export default Header 
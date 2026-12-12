import React, {Component} from 'react'

class Song extends Component{
    render(){

        const {title,artist,duration,albumCover} = this.props;
        return(
            <article className="content-section__card">
                <h2>{title}</h2>
                <p>{artist}</p>
                <p>{duration}</p>
                <img 
                src={albumCover}
                alt={`Portada del album ${title}`}/>
            </article>
        );
    }

}

export default Song;
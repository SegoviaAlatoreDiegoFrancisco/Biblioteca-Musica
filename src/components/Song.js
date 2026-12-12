import React, {Component} from 'react'

class Song extends Component{
    render(){

        const {title,albumCover,artist,duration} = this.props;
        return(
            <article className="content-section__card">
                <h2>{title}</h2>
                <img 
                src={albumCover}
                alt={`Portada del album ${title}`}/>
                <p>{artist}</p>
                <p>{duration}</p>
            </article>
        );
    }

}

export default Song;
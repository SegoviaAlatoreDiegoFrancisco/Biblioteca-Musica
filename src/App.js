import {Component} from 'react';
import Header from './components/Header'
import Song from './components/Song';

import "./css/App.css"

class App extends Component{
  constructor(props){
    super(props);

    this.songs=
        [
            {
               id:1,
                title:"Spaceship",
                artist:"Water From Your Eyes",
                duration: "4:50",
                albumCover:"https://i9.ytimg.com/s_p/OLAK5uy_mdBlVagOQTeIVc_W1yypf3cm8Sgj1TLnM/sddefault.jpg?sqp=COzE8tgGir7X7AMICNTTrMQGEAE=&rs=AOn4CLDY112mvfu99HuOUNm9QXSd9Roq8g&v=1753950676"
            },
            {
                id:2,
                title:"ALL THE LOVE (feat. Andre Troutman)",
                artist: "Kanye West",
                duration: "3:50",
                albumCover:"https://i.ytimg.com/vi/WFPidj_t828/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUABovOX_wMOCImk2NEGGODqBCDgqAE=&rs=AOn4CLDkR6DWaf6mxhT2TfJ2JII-Zykskw"
            },
            {
                id:3,
                title:" OLIMPO",
                artist:"MILO J",
                duration:"2:50",
                albumCover:"https://i.ytimg.com/vi/qLsFWXJmKU8/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUABovOX_wMOCK_vsr0GGODqBCDgqAE=&rs=AOn4CLA72S1HJ6QfViy9suKqeLBMYXPdkQ"
            },
            {
                id:4,
                title:"Minus Sixty One",
                artist:"WOODKID",
                duration: "5:16",
                albumCover:"https://i.ytimg.com/vi/hgB8hJ5spEM/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUABovOX_wMOCPSu98EGGODqBCDgqAE=&rs=AOn4CLBL37QwfzvKOtSf2r1L3mQ3r0YOiA"  
            },
            {
                id:5,
                title:"Infections Of A Different Kind",
                artist: "AURORA",
                duration: "5:29",
                albumCover:"https://i.ytimg.com/vi/9bdasfyaPjA/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUABovOX_wMOCMur_scGGODqBCDgqAE=&rs=AOn4CLDAl9YE_BZ5iQZGoV2WVKS0V9Ypgw"
            },
        ];
  }

  componentDidMount(){
    console.log("App loaded");
  }

  render(){
    return(
      <div className="App">
        <Header/>
        <section className="playlist-section" id="inicio">
          <h2>Canciones</h2>
          <main className="content-section">
            {this.songs.map((song)=>(
              <Song
                key={song.id}
                title={song.title}
                artist={song.artist}
                duration={song.duration}
                albumCover={song.albumCover}
                />
            ))}
          </main>
        </section>
      </div>
    );
  }
}

export default App
import React, { Component } from 'react';

class Song extends Component {
  render() {
    return (
      <div className="song-row">
        <span className="song-number">{this.props.number}</span>

        <div className="song-cover">
          <div className={`cover-art ${this.props.coverClass}`}>
            <span className="cover-symbol">{this.props.symbol}</span>
            <span className="cover-title">{this.props.coverTitle}</span>
          </div>
        </div>

        <div className="song-info">
          <h3>{this.props.title}</h3>
          <p>{this.props.artist}</p>
        </div>

        <span className="song-album">{this.props.album}</span>
        <span className="song-duration">{this.props.duration}</span>
        <div className="song-play">▶</div>
      </div>
    );
  }
}

export default Song;
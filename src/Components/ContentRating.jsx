import React, { Component } from "react";

class ContentRating extends Component {
  constructor(props) {
    super(props);

    this.state = {
      likes: 0,
      dislikes: 0
    };
  }

  handleLike = () => {
    this.setState({
      likes: this.state.likes + 1
    });
  };

  handleDislike = () => {
    this.setState({
      dislikes: this.state.dislikes + 1
    });
  };

  render() {
    return (
      <>
        <div className="content-rating">
          <p>
            React is a popular JavaScript library for building user interfaces.
          </p>

          <div className="rating-buttons">
            <button onClick={this.handleLike}>
              Like {this.state.likes}
            </button>

            <button onClick={this.handleDislike}>
              Dislike {this.state.dislikes}
            </button>
          </div>
        </div>
      </>
    );
  }
}

export default ContentRating;